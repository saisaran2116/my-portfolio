"""Blender source for the quiet, compact workstation on the study desk."""
import bpy, math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name, rgb, metallic=0, rough=.5):
    m=bpy.data.materials.new(name);m.diffuse_color=(*rgb,1);m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF')
    for k,v in [('Base Color',(*rgb,1)),('Roughness',rough),('Metallic',metallic)]:bs.inputs[k].default_value=v
    return m
black=mat('Powder coated graphite',(.023,.028,.031),.35)
rubber=mat('Soft black elastomer',(.009,.012,.016),0,.84)
alu=mat('Brushed aluminium',(.36,.39,.40),.84,.30)
keys=mat('Charcoal PBT',(.052,.060,.065),.02,.69)
legend=mat('Dye sub legends',(.70,.73,.72),0,.64)
blue=mat('USB insert',(.018,.10,.22)); led=mat('Power indicator',(.22,.81,.70))
def loc(x,y,z):return (x,-z,y)
def box(name,xyz,size,material,bevel=.005):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc(*xyz))
    o=bpy.context.object;o.name=name;w,h,d=size;o.dimensions=(w,d,h)
    bpy.ops.object.transform_apply(location=False,scale=True,rotation=False)
    o.data.materials.append(material)
    if bevel:
        mod=o.modifiers.new('Manufactured radius','BEVEL');mod.width=bevel;mod.segments=3
        norm=o.modifiers.new('Face normals','WEIGHTED_NORMAL')
    return o
def ellipsoid(name,xyz,size,material):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=18,location=loc(*xyz))
    o=bpy.context.object;o.name=name;o.scale=(size[0],size[2],size[1]);o.data.materials.append(material)
    for f in o.data.polygons:f.use_smooth=True
def wire(name,pts,radius,material):
    data=bpy.data.curves.new(name,'CURVE');data.dimensions='3D';data.resolution_u=10;data.bevel_depth=radius;data.bevel_resolution=2
    spl=data.splines.new('BEZIER');spl.bezier_points.add(len(pts)-1)
    for b,p in zip(spl.bezier_points,pts):
        b.co=loc(*p);b.handle_left_type=b.handle_right_type='AUTO'
    o=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(o);data.materials.append(material)
def lettering(x,z,s):
    c=bpy.data.curves.new('Key legend','FONT');c.body=s;c.size=.025;c.align_x='CENTER';c.align_y='CENTER'
    o=bpy.data.objects.new('Key legend',c);bpy.context.collection.objects.link(o);o.location=loc(x,1.480,z);c.materials.append(legend)
# Screen is a separate emissive interaction surface in Three.js.
box('Monitor shell',(.34,2.23,-.915),(1.91,1.10,.072),black,.026)
box('Vented rear housing',(.34,2.19,-.967),(1.38,.70,.073),rubber,.042)
box('Pivot',(.34,2.07,-1.027),(.39,.25,.14),black,.038)
box('Stanchion',(.34,1.76,-1.062),(.13,.68,.105),alu,.022)
box('Foot',(.34,1.417,-.93),(.67,.039,.46),alu,.018)
box('Power light',(1.205,1.699,-.874),(.028,.005,.002),led,.001)
ellipsoid('Webcam lens',(.34,2.765,-.875),(.008,.008,.005),rubber)
# Small form factor PC with a recessed front I/O strip and cooling slots.
box('Workstation', (1.90,1.792,-.895),(.45,.755,.63),black,.025)
box('Front panel',(1.90,1.79,-.572),(.422,.721,.018),alu,.016)
box('Inset',(1.90,1.825,-.560),(.373,.57,.008),rubber,.01)
for row in range(20):
    box('Vent',(1.91,1.609+row*.019,-.554),(.274,.009,.006),black,.003)
for i in [-1,1]:
    box('USB shell',(1.858+i*.072,1.482,-.552),(.064,.030,.008),rubber,.004)
    box('USB tongue',(1.858+i*.072,1.479,-.546),(.044,.006,.006),blue,.001)
ellipsoid('Front switch',(2.045,1.482,-.552),(.021,.021,.005),black)
ellipsoid('Status',(2.044,1.482,-.547),(.004,.004,.002),led)
for x in [1.76,2.04]:
    box('Feet',(x,1.414,-.89),(.07,.027,.45),rubber,.008)
wire('Display lead',[(.34,1.98,-1.02),(.35,1.46,-1.12),(.74,1.405,-1.24),(1.69,1.405,-1.27),(1.82,1.62,-1.22)],.012,rubber)
# Individually stepped caps with stagger, readable legends, and a full-width space bar.
box('Keyboard chassis',(.34,1.425,-.34),(1.51,.056,.48),alu,.024)
rows=[['Esc','1','2','3','4','5','6','7','8','9','0','-','=','Del'],
      ['Tab','Q','W','E','R','T','Y','U','I','O','P','[',']'],
      ['Caps','A','S','D','F','G','H','J','K','L',';','Enter'],
      ['Shift','Z','X','C','V','B','N','M',',','.','/','Shift'],
      ['Ctrl','Win','Alt','','Alt','Ctrl','<','>']]
for row,labels in enumerate(rows):
    sizes=[{'Shift':1.6,'Tab':1.4,'Caps':1.7,'Enter':1.8,'':5.4,'Ctrl':1.25,'Alt':1.15}.get(s,1) for s in labels]
    unit=1.43/sum(sizes); x=.34-.715; z=-.522+row*.088
    for s,w in zip(labels,sizes):
        width=w*unit
        box('Keycap',(x+width/2,1.459,z),(width-.009,.038,.079),keys,.008)
        if s:lettering(x+width/2,z-.002,s)
        x+=width
ellipsoid('Mouse',(1.304,1.447,-.25),(.099,.062,.152),black)
wire('Mouse button seam',[(1.304,1.478,-.382),(1.304,1.501,-.306),(1.304,1.508,-.25)],.002,rubber)
ellipsoid('Scroll wheel',(1.304,1.501,-.318),(.014,.014,.031),rubber)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'studio/Workstation.blend'),compress=True)
# Bake the static assembly into one mesh for efficient rendering, retaining the editable originals above.
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.convert(target='MESH');bpy.ops.object.join()
bpy.ops.export_scene.gltf(filepath=str(root/'dist/assets/workstation.glb'),export_format='GLB')
