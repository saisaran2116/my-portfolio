import sand3d as s3d
import math


def pyramid_metronome():
    housing = housing_part()
    f = s3d.local(housing, 0, -116, 76, rx=-10.9)
    door = s3d.at(front_door_part(), on=f)
    s3d.joint("door_hinge", door, f, kind="revolute", axis="+X", range=(0, 94.5))
    f2 = s3d.local(housing, 0, -95, 590)
    pend = s3d.at(pendulum_part(), on=f2)
    s3d.joint("pendulum_pivot", pend, f2, kind="revolute", axis="+Y", range=(-25.8, 25.8))
    f3 = s3d.local(pend, 0, 0, 155)
    weight = s3d.at(wedge_weight_part(), on=f3)
    s3d.joint("weight_slide", weight, f3, kind="prismatic", axis="+Z", range=(0, 270))
    rear_y = 110 - (110 - 40) / 520 * 205
    f4 = s3d.local(housing, 0, rear_y + 9, 265)
    key = s3d.at(winding_key_part(), on=f4)
    s3d.joint("key_rotation", key, f4, kind="continuous", axis="+Y")
    return s3d.assembly("pyramid_metronome", housing, door, pend, weight, key)


def housing_part():
    items = []

    def box(n, dims, pos, color, rot=(0, 0, 0), kind="plastic"):
        o = s3d.extrude(n, s3d.rect(dims[0], dims[1]), dims[2], both=True)
        o = s3d.at(o, x=pos[0], y=pos[1], z=pos[2], rx=rot[0], ry=rot[1], rz=rot[2])
        s3d.material(o, kind, color=color)
        items.append(o)

    def cyl(n, r, l, pos, rot=(0, 0, 0), kind="brass", color="#dca340"):
        o = s3d.extrude(n, s3d.circle(2 * r), l, both=True)
        o = s3d.at(o, x=pos[0], y=pos[1], z=pos[2], rx=rot[0], ry=rot[1], rz=rot[2])
        s3d.material(o, kind, color=color)
        items.append(o)

    box("plinth", (380, 270, 60), (0, 0, 30), "#3d1f0d")
    outer = s3d.loft(
        "outer_shell", s3d.at(s3d.rect(320, 220), z=60), s3d.at(s3d.rect(120, 80), z=580)
    )
    inner = s3d.loft(
        "inner_shell", s3d.at(s3d.rect(292, 192), z=59), s3d.at(s3d.rect(92, 52), z=566)
    )
    shell = s3d.cut(outer, inner)
    opening = s3d.extrude("service_opening", s3d.rect(224, 179), 200, both=True)
    opening = s3d.at(opening, y=-110, z=178)
    shell = s3d.cut(shell, opening)
    s3d.material(shell, "oak", color="#783f1a")
    items.append(shell)
    box("mechanism_plate", (170, 10, 205), (0, -58, 161.5), "#080907")
    cyl("winding_spring_drum", 38, 14, (-50, -68, 182), (-90, 0, 0))
    cyl("spring_spiral_face", 30, 4, (-50, -77, 182), (-90, 0, 0), "steel", "#b8bfbd")
    cyl("escape_wheel", 12, 14, (45, -68, 217), (-90, 0, 0))
    box("escapement_anchor", (55, 10, 10), (50, -60, 248), "#b8bfbd", (0, 0, 21.8), "steel")
    for x, tag in [(-155, "neg"), (155, "pos")]:
        box("hinge_leaf_" + tag, (44, 18, 30), (x, -116, 88), "#dca340")
        cyl("hinge_knuckle_" + tag, 7, 60, (x, -122, 76), (0, 90, 0))
    for x, tag in [(-60, "neg"), (60, "pos")]:
        box("pivot_bracket_" + tag, (14, 68, 36), (x, -69, 588), "#dca340")
    cyl("pivot_shaft", 6, 155, (0, -95, 590), (0, 90, 0), "steel", "#b8bfbd")
    rear_y = 110 - (110 - 40) / 520 * 205
    cyl("rear_key_bushing", 15, 9, (0, rear_y + 4.5, 265), (-90, 0, 0))
    return s3d.group("housing", *items)


def front_door_part():
    a = s3d.extrude("door_panel", s3d.rect(250, 18), 205, both=True)
    a = s3d.at(a, y=-9, z=102.5)
    s3d.material(a, "oak", color="#783f1a")
    b = s3d.extrude("door_nameplate", s3d.rect(220, 4), 26, both=True)
    b = s3d.at(b, y=-20, z=175)
    s3d.material(b, "brass", color="#dca340")
    c = s3d.extrude("door_hinge_barrel", s3d.circle(14), 82, both=True)
    c = s3d.at(c, y=-9, ry=90)
    s3d.material(c, "brass", color="#dca340")
    d = s3d.extrude("door_pull", s3d.circle(20), 16, both=True)
    d = s3d.at(d, y=-25, z=98.4, rx=90)
    s3d.material(d, "brass", color="#dca340")
    return s3d.group("front_door", a, b, c, d)


def pendulum_part():
    items = []

    def cyl(n, r, l, z, rot=(0, 0, 0), kind="steel", color="#b8bfbd"):
        o = s3d.extrude(n, s3d.circle(2 * r), l, both=True)
        o = s3d.at(o, z=z, rx=rot[0], ry=rot[1], rz=rot[2])
        s3d.material(o, kind, color=color)
        items.append(o)

    cyl("upper_rod", 4.2, 470, 252)
    cyl("lower_rod", 4.2, 170, -102)
    cyl("pivot_bushing", 18, 12, 0, (-90, 0, 0), "brass", "#dca340")
    cyl("lower_bob", 15, 10, -190, kind="brass", color="#dca340")
    return s3d.group("pendulum", *items)


def wedge_weight_part():
    ob = s3d.loft("weight_body", s3d.at(s3d.rect(66, 33), z=-29), s3d.at(s3d.rect(50, 27), z=29))
    s3d.material(ob, "brass", color="#dca340")
    screw = s3d.extrude("friction_screw", s3d.rect(8, 22), 8, both=True)
    screw = s3d.at(screw, y=-15.2)
    s3d.material(screw, "steel", color="#b8bfbd")
    return s3d.group("wedge_weight", ob, screw)


def winding_key_part():
    a = s3d.extrude("key_shaft", s3d.circle(11), 40, both=True)
    a = s3d.at(a, y=20, rx=-90)
    s3d.material(a, "steel", color="#b8bfbd")
    b = s3d.extrude("key_hub", s3d.circle(32), 9, both=True)
    b = s3d.at(b, y=43, rx=-90)
    s3d.material(b, "brass", color="#dca340")
    c = s3d.extrude("key_wings", s3d.rect(78, 8), 20, both=True)
    c = s3d.at(c, y=50)
    s3d.material(c, "brass", color="#dca340")
    return s3d.group("winding_key", a, b, c)
