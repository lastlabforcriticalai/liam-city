"""Rebuild the embedded sculpture meshes with Blender 4.3. See docs/SCULPTURES.md."""
import base64
import hashlib
import io
import json
import math
from pathlib import Path
import struct
import sys
import zlib

import bmesh
import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
SOURCES = {
    "cristo": ("christ-the-redeemer", "199a59b4a07e984c10823b67af78b91192d84b07807eee97702fea224e52fb84"),
    "liberty": ("statue-of-liberty", "581d99fd34e0ec5c1423cccccf9b0fb9f564f2d134bbb99d16a9e7ba8f1ee792"),
}
# Fixed triangle targets per part keep the face, cloth and torch at every quality.
BUDGETS = {
    "cristo": [(1450,), (2350,), (4000,)],
    "liberty": [(1000, 710, 360), (1530, 1080, 510), (2460, 1740, 850)],
}
VARIANTS = ("classic", "mobile", "diorama")
SUN = Vector((-.45, -.64, .64)).normalized()
DIORAMA_SUN = Vector((-.77, -.41, .55)).normalized()
BASE = {"cristo": (222, 218, 204), "liberty": (126, 179, 157)}
GOLD = (241, 184, 67)


def b64(data):
    return base64.b64encode(data).decode("ascii")


def source_parts(kind, source):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source))
    objects = sorted((o for o in bpy.context.scene.objects if o.type == 'MESH'), key=lambda o: o.name)
    turn = Matrix.Rotation(-math.pi / 2 if kind == 'liberty' else 0, 4, 'Z')
    # Detach from the imported hierarchy before bringing every part into one space.
    for ob in objects:
        transform = turn @ ob.matrix_world.copy()
        ob.parent = None
        ob.matrix_world = Matrix.Identity(4)
        ob.data.transform(transform)
    if kind == 'cristo':
        bpy.ops.object.select_all(action='DESELECT')
        for ob in objects:
            ob.select_set(True)
        bpy.context.view_layer.objects.active = objects[0]
        bpy.ops.object.join()
        objects = [bpy.context.view_layer.objects.active]
    pts = np.array([tuple(v.co) for ob in objects for v in ob.data.vertices])
    low, high = pts[:, 2].min(), pts[:, 2].max()
    foot = low + (high - low) * (.298 if kind == 'cristo' else .030)
    h = high - foot
    shoes = pts[(pts[:, 2] >= foot) & (pts[:, 2] <= foot + .055 * h)]
    center = (shoes.max(axis=0) + shoes.min(axis=0)) / 2
    width = np.ptp(pts[:, 0])
    sx = (28 / 30) / width if kind == 'cristo' else 1 / h
    transform = Matrix.Diagonal((sx, 1 / h, 1 / h, 1)) @ Matrix.Translation((-center[0], -center[1], -foot))
    for ob in objects:
        ob.data.transform(transform)
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=.000008)
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:],
                               plane_co=(0, 0, -.0002), plane_no=(0, 0, 1), clear_inner=True)
        bmesh.ops.triangulate(bm, faces=list(bm.faces))
        bm.to_mesh(ob.data)
        bm.free()
        ob.data.update()
    return objects


def simplified(ob, budget):
    mod = ob.modifiers.new("Silhouette", 'DECIMATE')
    mod.ratio = min(1.0, budget / len(ob.data.polygons))
    mod.use_collapse_triangulate = True
    deps = bpy.context.evaluated_depsgraph_get()
    evaluated = ob.evaluated_get(deps)
    mesh = bpy.data.meshes.new_from_object(evaluated)
    ob.modifiers.remove(mod)
    mesh.calc_loop_triangles()
    return mesh


def patina_from_texture(mesh):
    """Transfer subtle variations of the source copper to the reduced geometry."""
    layer = mesh.uv_layers.active
    if not layer or not mesh.materials:
        return None
    nodes = mesh.materials[0].node_tree.nodes
    surface = next((node for node in nodes if node.type == 'BSDF_PRINCIPLED'), None)
    if not surface or not surface.inputs['Base Color'].links:
        return None
    texture = surface.inputs['Base Color'].links[0].from_node
    if texture.type != 'TEX_IMAGE' or not texture.image:
        return None
    image = texture.image
    w, h = image.size
    pixels = np.empty(len(image.pixels), np.float32)
    image.pixels.foreach_get(pixels)
    pixels = pixels.reshape(h,w,4)
    uv = np.empty(len(mesh.loops)*2,np.float32)
    layer.data.foreach_get('uv',uv)
    u,v = (uv.reshape(-1,2)%1).T
    colors = pixels[(v*h).astype(int)%h,(u*w).astype(int)%w,:3]
    srgb = np.clip(1.055*np.maximum(0,colors)**(1/2.4)-.055,0,1)
    indices = np.empty(len(mesh.loops),np.int32)
    mesh.loops.foreach_get('vertex_index',indices)
    per_vertex = np.zeros((len(mesh.vertices),3))
    np.add.at(per_vertex,indices,srgb)
    per_vertex /= np.maximum(1,np.bincount(indices,minlength=len(mesh.vertices)))[:,None]
    return np.clip(per_vertex - np.median(per_vertex,axis=0),-.31,.31)


def part_data(mesh, kind, torch, variant):
    verts = [v.co.copy() for v in mesh.vertices]
    faces = [tuple(t.vertices) for t in mesh.loop_triangles]
    tree = BVHTree.FromPolygons(verts, faces, all_triangles=True)
    detailed = variant != "classic"
    patina = patina_from_texture(mesh) if detailed and kind == "liberty" else None
    packed = []
    # Ambient occlusion on the actual folds and face is baked once during authoring.
    for v in mesh.vertices:
        pos = v.co
        n = v.normal.normalized()
        tangent = n.orthogonal().normalized()
        other = n.cross(tangent)
        open_sky = 0
        for j in range(8):
            angle = math.tau * j / 8
            ray = (.55*n + .835*(math.cos(angle)*tangent + math.sin(angle)*other)).normalized()
            hit = tree.ray_cast(pos + n*.001, ray, .045)[0]
            open_sky += hit is None
        shade = (.70 + .28 * max(0, n.dot(SUN)) + .06 * max(0, n.z)) * (.78 + .22*open_sky/8)
        color = GOLD if torch and pos.z > .901 else BASE[kind]
        if detailed:
            side_light = max(0, n.dot(DIORAMA_SUN))
            shade = (.60 + .43*side_light + .055*max(0,n.z)) * (.66 + .34*open_sky/8)
            if kind == 'cristo':
                color = (220, 221, 213)
            elif patina is not None and color != GOLD:
                color = tuple(np.array(color) + 110*patina[v.index])
        rgb = tuple(round(max(0,min(255, a*shade))) for a in color)
        packed.append(((pos.x, pos.z, -pos.y), rgb))
    return packed, faces


def encode(verts, tris):
    data = io.BytesIO()
    data.write(struct.pack('<HH', len(verts), len(tris)))
    for xyz, color in verts:
        data.write(struct.pack('<hhhBBB', *(round(p*30000) for p in xyz), *color))
    for face in tris:
        data.write(struct.pack('<HHH', *face))
    return b64(data.getvalue())


def png_chunk(kind, data):
    return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind+data))


def portrait(verts, tris):
    # Transparent orthographic thumbnails for the construction palette and the 2D map.
    w, h, aa = 120, 136, 2
    xyz = np.array([p for p, _ in verts])
    colors = np.array([c for _, c in verts])
    az, el = math.radians(-12), math.radians(7)
    eye = np.array([math.sin(az)*math.cos(el), math.sin(el), math.cos(az)*math.cos(el)])
    right = np.array([math.cos(az), 0, -math.sin(az)])
    points = np.stack((xyz@right, -xyz@np.cross(eye, right), xyz@eye), axis=1)
    lo, hi = points[:, :2].min(axis=0), points[:, :2].max(axis=0)
    scale = min((w-9)/(hi[0]-lo[0]), (h-9)/(hi[1]-lo[1]))
    points[:, :2] = ((points[:, :2]-(lo+hi)/2)*scale + np.array([w,h])/2)*aa
    depth = np.full((h*aa, w*aa), -np.inf)
    image = np.zeros((h*aa, w*aa, 4), dtype=np.uint8)
    for face in tris:
        ids = list(face)
        x,y,z = points[ids].T
        det = (y[1]-y[2])*(x[0]-x[2]) + (x[2]-x[1])*(y[0]-y[2])
        if abs(det) < 1e-8:
            continue
        x0, x1 = max(0,int(min(x))), min(w*aa-1,math.ceil(max(x)))
        y0, y1 = max(0,int(min(y))), min(h*aa-1,math.ceil(max(y)))
        yy, xx = np.ogrid[y0:y1+1,x0:x1+1]
        dx, dy = xx+.5-x[2], yy+.5-y[2]
        u = ((y[1]-y[2])*dx+(x[2]-x[1])*dy)/det
        v = ((y[2]-y[0])*dx+(x[0]-x[2])*dy)/det
        zz = u*z[0]+v*z[1]+(1-u-v)*z[2]
        region = depth[y0:y1+1,x0:x1+1]
        mask = (u>=0)&(v>=0)&(u+v<=1)&(zz>=region)
        pixels = image[y0:y1+1,x0:x1+1]
        shade = u[...,None]*colors[ids[0]] + v[...,None]*colors[ids[1]] + (1-u-v)[...,None]*colors[ids[2]]
        pixels[mask,:3] = shade[mask].clip(0,255)
        pixels[mask,3] = 255
        region[mask] = zz[mask]
    samples = image.reshape(h,aa,w,aa,4).mean(axis=(1,3))
    samples[:,:,:3] *= 255/np.maximum(samples[:,:,3:],1)
    samples = np.rint(samples).clip(0,255).astype(np.uint8)
    scanlines = b''.join(b'\0'+row.tobytes() for row in samples)
    header = struct.pack('>IIBBBBB',w,h,8,6,0,0,0)
    return b64(b'\x89PNG\r\n\x1a\n'+png_chunk(b'IHDR',header)+png_chunk(b'IDAT',zlib.compress(scanlines,9))+png_chunk(b'IEND',b''))


def main():
    folder = Path(sys.argv[sys.argv.index('--')+1])
    output = {}
    for kind, (slug, expected) in SOURCES.items():
        source = folder/slug/(slug+'.glb')
        if hashlib.sha256(source.read_bytes()).hexdigest() != expected:
            raise ValueError(f"Source hash mismatch: {slug}")
        parts = source_parts(kind, source)
        asset = output[kind] = {}
        for variant, budgets in zip(VARIANTS, BUDGETS[kind]):
            verts, tris = [], []
            for ob, budget in zip(parts, budgets, strict=True):
                mesh = simplified(ob, budget)
                points, faces = part_data(mesh, kind, ob.name.startswith('Torch'), variant)
                offset = len(verts)
                verts.extend(points)
                tris.extend(tuple(offset+j for j in face) for face in faces)
                bpy.data.meshes.remove(mesh)
            asset[variant] = encode(verts, tris)
            if variant == 'diorama':
                asset['portrait'] = portrait(verts, tris)
            print(kind, variant, len(verts), len(tris))
    page = ROOT/'index.html'
    markup = page.read_text()
    begin, end = '/* BEGIN SCULPTURE ASSETS */', '/* END SCULPTURE ASSETS */'
    left, tail = markup.split(begin)
    _, right = tail.split(end)
    page.write_text(left+begin+'\nconst SCULPTURE_ASSETS = '+json.dumps(output,separators=(',',':'))+';\n'+end+right)


if __name__ == '__main__':
    main()
