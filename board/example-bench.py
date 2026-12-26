# Builds the example bench in Blender and exports it: blender -b -P board/example-bench.py
import bpy, math, os, sys
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name, rgb, rough=.8):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = rough; return m
wood, iron = mat('Wood', (.62, .23, .05)), mat('Iron', (.02, .25, .27), .4)
def box(size, at, m, tilt=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at, rotation=(tilt, 0, 0)); o = bpy.context.object; o.scale = size; o.data.materials.append(m)
    v = o.modifiers.new('Bevel', 'BEVEL'); v.width = .02; v.segments = 2; return o
# Blender: Z is up, and the front faces -Y (what Numpad 1 shows)
for i in range(3): box((1.7, .15, .06), (0, -.2 + i * .18, .46), wood)
for i in range(2): box((1.7, .05, .15), (0, .27 + i * .04, .66 + i * .2), wood, -.2)
for s in (-1, 1):
    box((.08, .5, .06), (s * .68, 0, .4), iron); box((.08, .07, .4), (s * .68, -.2, .2), iron); box((.08, .07, .95), (s * .68, .25, .47), iron, -.12); box((.08, .42, .05), (s * .68, -.02, .68), iron)
    box((.08, .05, .24), (s * .68, -.2, .56), iron)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../game/models/bench.glb')
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_apply=True)
