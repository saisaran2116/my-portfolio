"""Build the courtyard and study fittings. Run in Blender background mode."""
from pathlib import Path
from math import sin, cos, pi, sqrt
import bpy
import bmesh
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
palette = {}
def finish(name, hex_value, rough=.82, metal=0):
    rgb = [int(hex_value[i:i+2],16)/255 for i in (0,2,4)]
    linear = [c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4 for c in rgb]
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*linear,1)
    m.use_nodes = True
    bs = m.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value = (*linear,1)
    bs.inputs['Roughness'].default_value = rough
    bs.inputs['Metallic'].default_value = metal
    palette[name] = m
    return name

clay = finish('Oxide limewash','b5684c')
rose = [finish('Fired clay '+str(i),color) for i,color in enumerate(['a7553d','c37856','b8694a','c7805f','b96144'])]
sand = finish('Honed sandstone','dfbf93')
chalk = finish('Lime mortar','e8dbc0')
teak = finish('Oiled teak','6a402c',.52)
reed = finish('Honey cane','c89859',.61)
bronze = finish('Aged brass','917047',.43,.58)
olive = finish('Deep olive glaze','334c42',.29)
foliage = [finish('Leaf '+str(i),col) for i,col in enumerate(['476e4b','638550','839156','355f47'])]
ink = finish('Bottle green ceramic','274642')
# Model in web world coordinates. Blender Z-up converts back on glTF export.
def xyz(p): return (p[0],-p[2],p[1])
class Part:
    def __init__(self,name):
        self.name=name; self.verts=[]; self.faces=[]; self.mats=[]
    def add(self,points,faces,mat):
        k=len(self.verts)
        self.verts.extend(map(xyz,points))
        self.faces.extend([tuple(k+i for i in face) for face in faces])
        self.mats.extend([mat]*len(faces))
    def prism(self,outline,front,back,mat):
        n=len(outline)
        verts=[(x,y,z) for z in [front,back] for x,y in outline]
        self.add(verts,[tuple(range(n)),tuple(reversed(range(n,2*n)))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],mat)
    def box(self,x,y,z,w,h,d,mat):
        self.prism([(x-w/2,y-h/2),(x+w/2,y-h/2),(x+w/2,y+h/2),(x-w/2,y+h/2)],z+d/2,z-d/2,mat)
    def rod(self,start,end,r,mat,n=8):
        a,b=Vector(start),Vector(end)
        axis=(b-a).normalized()
        u=axis.cross(Vector((0,1,0)) if abs(axis.y)<.92 else Vector((1,0,0))).normalized()*r
        v=axis.cross(u)
        pts=[p+u*cos(2*pi*i/n)+v*sin(2*pi*i/n) for p in (a,b) for i in range(n)]
        self.add(pts,[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],mat)
    def save(self,collection):
        data=bpy.data.meshes.new(self.name)
        data.from_pydata(self.verts,[],self.faces)
        mats=list(dict.fromkeys(self.mats))
        for m in mats:data.materials.append(palette[m])
        for f,m in zip(data.polygons,self.mats):f.material_index=mats.index(m)
        bm=bmesh.new(); bm.from_mesh(data)
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
        bm.to_mesh(data); bm.free()
        obj=bpy.data.objects.new(self.name,data); collection.objects.link(obj)
        return obj

def collection(name):
    c=bpy.data.collections.new(name); scene.collection.children.link(c); return c

def archivolt(part,x,spring,inner,outer,z,depth,count,mats,gap=0):
    for i in range(count):
        a=(i+gap)*pi/count; b=(i+1-gap)*pi/count
        steps=max(3,48//count); angles=[a+(b-a)*j/steps for j in range(steps+1)]
        pts=[(x+r*cos(t),spring+r*sin(t)) for r,ts in [(outer,angles),(inner,reversed(angles))] for t in ts]
        part.prism(pts,z+depth,z,mats[i%len(mats)])

exterior=collection('Veranda • masonry and garden')
inside=collection('Study • joinery and lighting')
wall=Part('Three bay limewashed arcade')
z=8.60
for x,r,s,horizontal in [(-4.6,1.70,3.20,3.0),(0,1.52,4.00,1.60),(4.6,1.70,3.20,3.0)]:
    # The center bay rises above the two loggias.
    high=6.36 if x==0 else 5.76
    for direction in [-1,1]:
        left,right=sorted([x+direction*r,x+direction*horizontal])
        wall.box((left+right)/2,high/2,z,right-left,high,.57,clay)
    pts=[(x+r*cos(i*pi/48),s+r*sin(i*pi/48)) for i in range(49)]
    wall.prism(pts+[(x-r,high),(x+r,high)],z+.285,z-.285,clay)
    arcade=Part('Archivolt and springers '+str(x))
    archivolt(arcade,x,s,r,r+.20,z+.28,.09,29,rose,.022)
    archivolt(arcade,x,s,r+.205,r+.245,z+.28,.11,1,[sand])
    for d in [-1,1]:
        xp=x+d*(r+.10)
        arcade.box(xp,s/2,z+.305,.20,s,.14,rose[1])
        arcade.box(xp,s-.04,z+.32,.32,.13,.23,sand)
        arcade.box(xp,.31,z+.32,.32,.62,.22,sand)
    width=2*horizontal
    arcade.box(x,high+.04,z,width+.02,.10,.76,sand)
    arcade.box(x,high+.14,z,width+.10,.10,.83,rose[0])
    arcade.save(exterior)
    if x:
        # Interlocking quatrefoils line each side window. True openings cast shadows.
        screen=Part('Cane quatrefoil screen '+str(x))
        for row in range(5):
            for col in range(7):
                cx=x+(col-3)*.46; cy=1.34+row*.46
                steps=32
                pts=[]
                for j in range(steps):
                    t=2*pi*j/steps; radius=.191+.039*cos(4*t)
                    for k in range(5):
                        angle=2*pi*k/5
                        rr=radius+.019*cos(angle)
                        pts.append((cx+rr*cos(t),cy+rr*sin(t),z+.07+.019*sin(angle)))
                screen.add(pts,[(j*5+k,j*5+(k+1)%5,((j+1)%steps)*5+(k+1)%5,((j+1)%steps)*5+k) for j in range(steps) for k in range(5)],reed)
        for y in [1.10,3.45]: screen.box(x,y,z+.07,3.32,.06,.10,teak)
        screen.save(exterior)
    else:
        fan=Part('Sunburst transom')
        for i in range(1,12):
            a=i*pi/12
            fan.rod((0,s,z+.05),(r*cos(a),s+r*sin(a),z+.05),.022,bronze)
        archivolt(fan,0,s,.58,.61,z+.03,.03,1,[bronze])
        fan.save(exterior)
for side in [-1,1]:
    wall.box(side*9,2.88,z,2.8,5.76,.57,clay)
wall.save(exterior)

# A high parapet conceals the ceiling from outside. The tiled slopes run from its
# flashing to the veranda eaves, with overlaps and rounded ends visible from below.
roof=Part('Veranda roof • overlapping barrel tiles')
roof.box(0,6.54,8.92,20.8,1.35,.50,clay)
roof.box(0,7.235,8.92,20.95,.09,.58,sand)
for cx,width,eave in [(-6.0,8.8,5.93),(0,3.2,6.52),(6.0,8.8,5.93)]:
    count=round(width/.24)
    cell=width/count
    front=9.62; back=9.12
    roof.box(cx,eave-.06,9.27,width,.14,.74,teak)
    for j in range(count):
        mid=cx-width/2+(j+.5)*cell
        for row in range(3):
            first=row/3; last=(row+1.07)/3
            pts=[]
            for t in [first,last]:
                for k in range(9):
                    angle=pi*k/8
                    pts.append((mid+.5*cell*cos(angle), eave+(7.18-eave)*t+.09*sin(angle)-row*.012, front+(back-front)*t))
            roof.add(pts,[(k,k+1,k+10,k+9) for k in range(8)],rose[(j*7+row)%len(rose)])
            if row==0:
                roof.add(pts[:9],[tuple(range(9))],rose[0])
roof.save(exterior)

# A patterned threshold, planter, and ceramic rim terminate the front walk.
tile=Part('Inlaid threshold')
for i in range(-7,8):
    x=i*.31
    for j in range(2):
        zz=9.63+j*.27
        tile.box(x,.153,zz,.306,.012,.266,sand)
        tile.add([(x,.161,zz-.104),(x+.109,.161,zz),(x,.161,zz+.104),(x-.109,.161,zz)],[(0,1,2,3)],olive if (i+j)%2 else rose[0])
tile.save(exterior)
for side in [-1,1]:
    p=Part('Veranda planting '+str(side))
    x=side*5.55; zz=10.37
    # Thrown pot and generous arching leaves, with a central fold to catch the light.
    rings=[(.34,.13),(.43,.17),(.49,.36),(.54,.77),(.55,.87),(.59,.90),(.59,.98),(.49,.99),(.47,.89)]
    n=48
    p.add([(x+r*cos(i*2*pi/n),y,zz+r*sin(i*2*pi/n)) for r,y in rings for i in range(n)],
          [(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(rings)-1) for i in range(n)],olive)
    for i in range(19):
        a=i*2.39996; length=1.0+(i%5)*.16; rise=.55+(i%7)*.17
        pts=[]
        for k in range(13):
            t=k/12; w=.16*sin(pi*t)**.72
            rr=length*t**1.2; yy=.86+rise*sin(t*2.30)+.12*t
            for q in [-1,0,1]:
                pts.append((x+rr*cos(a)-w*q*sin(a),yy-abs(q)*w*.48,zz+rr*sin(a)+w*q*cos(a)))
        p.add(pts,[(3*j+k,3*j+k+1,3*j+k+4,3*j+k+3) for j in range(12) for k in range(2)],foliage[i%4])
    p.save(exterior)

# A walnut ceiling raft frames the study's fan and leaves the controls clear.
raft=Part('Coffered timber ceiling')
for side in [-1,1]:
    for i in range(9):
        raft.box(side*(3.32+i*.40),6.72,.55,.082,.22,14.6,teak)
    raft.box(side*3.13,6.71,.55,.12,.27,14.64,teak)
for k in range(5): raft.box(0,6.77,-5.3+k*2.9,6.23,.17,.10,teak)
raft.save(inside)
# Woven rattan over each switchable opal bulb.
for index,(x,y) in enumerate([(-3.45,4.65),(-2.9,5.16),(-2.42,4.87)]):
    shade=Part('Woven pendant '+str(index+1))
    def knot(t,a):
        r=.10+.245*sin(pi*t)**.78
        return (x+r*cos(a),y+.25-.5*t,-5.1+r*sin(a))
    for k in range(24):
        for j in range(10):shade.rod(knot(j/10,k*pi/12),knot((j+1)/10,k*pi/12),.009,reed,6)
    for t in [.08,.22,.50,.78,.92]:
        for k in range(40):shade.rod(knot(t,k*pi/20),knot(t,(k+1)*pi/20),.009,reed,6)
    shade.save(inside)
# Carved side-wall dado. Slender stiles leave the interactive wall pieces in front.
for side in [-1,1]:
    panel=Part('Walnut wall panels '+str(side))
    for i in range(28):
        panel.box(side*6.83,.66,-6.25+i*.5,.06,1.12,.052,teak)
    panel.box(side*6.83,1.33,.49,.095,.12,14.6,teak)
    panel.save(inside)

bpy.context.preferences.filepaths.save_version=0
scene.world=bpy.data.worlds.new('Courtyard sky')
# Open the editable source facing the arcade in material colour.
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            space=area.spaces.active; space.shading.color_type='MATERIAL'
            space.region_3d.view_location=(0,-8.6,2.8)
            space.region_3d.view_rotation=Vector((0,1,-.07)).to_track_quat('-Z','Y')
            space.region_3d.view_distance=17
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'studio'/'Courtyard House.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=str(ROOT/'dist/assets/courtyard-house.glb'),export_format='GLB',export_yup=True,export_cameras=False,export_lights=False)
