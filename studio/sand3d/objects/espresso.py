import sand3d as s3d
import math


def single_group_espresso_machine():
    body = body_part()
    hf = s3d.local(body, 0, 272, 340)
    head = s3d.at(group_head_part(), on=hf)
    pf_f = s3d.local(head)
    pf = s3d.at(portafilter_part(), on=pf_f)
    s3d.joint(
        "group_head_to_portafilter",
        pf,
        pf_f,
        kind="revolute",
        axis="+Z",
        range=(-1.05 * 180 / math.pi, 0.12 * 180 / math.pi),
    )
    sf = s3d.local(body, 279, 244, 440)
    wand = s3d.at(steam_wand_part(), on=sf)
    s3d.joint(
        "body_to_steam_wand",
        wand,
        sf,
        kind="revolute",
        axis="+Z",
        range=(-1.1 * 180 / math.pi, 1.1 * 180 / math.pi),
    )
    lf = s3d.local(body, -268.5, 185, 360)
    left = s3d.at(left_panel_part(), on=lf)
    s3d.joint(
        "body_to_left_panel", left, lf, kind="revolute", axis="-Z", range=(0, 1.3 * 180 / math.pi)
    )
    rf = s3d.local(body, 268.5, 185, 360)
    right = s3d.at(right_panel_part(), on=rf)
    s3d.joint(
        "body_to_right_panel", right, rf, kind="revolute", axis="+Z", range=(0, 1.3 * 180 / math.pi)
    )
    tf = s3d.local(body, 0, 135, 118)
    tray = s3d.at(tray_part(), on=tf)
    s3d.joint("body_to_tray", tray, tf, kind="prismatic", axis="+Y", range=(0, 170))
    return s3d.assembly(
        "single_group_espresso_machine",
        s3d.group("body_structure", body, head),
        pf,
        wand,
        left,
        right,
        tray,
    )


def _box(name, dims, pos, mat):
    o = s3d.extrude(name, s3d.rect(dims[0], dims[1]), dims[2], both=True)
    return s3d.material(s3d.at(o, x=pos[0], y=pos[1], z=pos[2]), mat[0], color=mat[1])


def _cyl(name, r, l, pos, mat, rot=(0, 0, 0)):
    o = s3d.extrude(name, s3d.circle(2 * r), l, both=True)
    return s3d.material(
        s3d.at(o, x=pos[0], y=pos[1], z=pos[2], rx=rot[0], ry=rot[1], rz=rot[2]),
        mat[0],
        color=mat[1],
    )


def body_part():
    dark = ("plastic", "#242629")
    steel = ("steel", "#ccd1d6")
    satin = ("brushed_steel", "#a8b0b8")
    p = []
    p += [
        _box("base_block", (480, 180, 160), (0, -110, 80), dark),
        _box("left_skirt", (50, 360, 200), (-235, 0, 100), dark),
        _box("right_skirt", (50, 360, 200), (235, 0, 100), dark),
        _box("rear_cross", (420, 100, 160), (0, -160, 80), dark),
    ]
    p += [
        _box("left_front_post", (35, 100, 420), (-245, 205, 320), steel),
        _box("right_front_post", (35, 100, 420), (245, 205, 320), steel),
        _box("left_rear_post", (35, 100, 380), (-245, -205, 300), steel),
        _box("right_rear_post", (35, 100, 380), (245, -205, 300), steel),
        _box("rear_wall", (520, 30, 460), (0, -255, 330), ("brushed_steel", "#a8b0b8")),
        _box("top_deck", (520, 440, 16), (0, -20, 592), steel),
        _box("front_brow", (520, 70, 90), (0, 225, 545), steel),
        _box("left_fascia", (150, 14, 240), (-155, 230, 420), steel),
        _box("right_fascia", (150, 14, 240), (155, 230, 420), steel),
        _box("center_mount_panel", (110, 14, 154), (0, 230, 423), steel),
        _box("tray_bridge", (520, 50, 80), (0, 215, 215), steel),
    ]
    p += [
        _box("left_guide", (18, 340, 11), (-170, 45, 110.5), satin),
        _box("right_guide", (18, 340, 11), (170, 45, 110.5), satin),
        _cyl("steam_pivot_support", 14, 64, (279, 244, 472), satin),
        _box("steam_support_block", (70, 20, 50), (244, 220, 430), steel),
    ]
    xy = s3d.spline([(-220, -160), (-220, 150), (220, 150), (220, -160)], closed=True)
    rail = s3d.wire("cup_rail", xy, 10)
    rail = s3d.at(rail, z=645)
    p.append(s3d.material(rail, "brushed_steel", color="#a8b0b8"))
    for i, (x, y) in enumerate([(-220, -160), (-220, 150), (220, 150), (220, -160)]):
        p.append(_cyl(f"rail_post_{i}", 6, 45, (x, y, 622.5), satin))
    return s3d.group("body", *p)


def group_head_part():
    st = ("brushed_steel", "#a8b0b8")
    ss = ("steel", "#ccd1d6")
    return s3d.group(
        "group_head",
        _box("mount_block", (120, 50, 70), (0, -10, 55), st),
        _cyl("nose", 39, 85, (0, 40, 40), st, (90, 0, 0)),
        _cyl("brew_collar", 31, 16, (0, 0, 8), ss),
    )


def portafilter_part():
    st = ("brushed_steel", "#a8b0b8")
    br = ("plastic", "#2b1f17")
    bl = ("plastic", "#141416")
    return s3d.group(
        "portafilter",
        _cyl("lug_ring", 41, 8, (0, 0, -4), st),
        _cyl("basket", 34, 22, (0, 0, -11), st),
        _box("neck", (18, 55, 18), (0, 45, -28), st),
        _cyl("grip", 12, 160, (0, 125, -28), br, (90, 0, 0)),
        _cyl("end_cap", 15, 22, (0, 205, -28), bl, (90, 0, 0)),
    )


def steam_wand_part():
    st = ("brushed_steel", "#a8b0b8")
    path = s3d.spline([(0, 0, -24), (-6, 8, -50), (-16, 20, -90), (-29, 38, -160), (-41, 57, -245)])
    return s3d.group(
        "steam_wand",
        _cyl("pivot_collar", 9, 24, (0, 0, -12), st),
        s3d.material(s3d.wire("steam_wand_tube", path, 9), "brushed_steel", color="#a8b0b8"),
        _cyl("tip", 3.8, 26, (-41, 57, -258), st, (28.65, 6.88, 0)),
    )


def left_panel_part():
    st = ("steel", "#ccd1d6")
    sa = ("brushed_steel", "#a8b0b8")
    bl = ("plastic", "#141416")
    return s3d.group(
        "left_panel",
        _box("panel", (12, 390, 340), (0, -195, 0), st),
        _box("bead", (6, 290, 200), (3, -205, 0), sa),
        _cyl("pull", 5, 100, (-6, -90, 0), bl),
    )


def right_panel_part():
    st = ("steel", "#ccd1d6")
    sa = ("brushed_steel", "#a8b0b8")
    bl = ("plastic", "#141416")
    return s3d.group(
        "right_panel",
        _box("panel", (12, 390, 340), (0, -195, 0), st),
        _box("bead", (6, 290, 200), (-3, -205, 0), sa),
        _cyl("pull", 5, 100, (6, -90, 0), bl),
    )


def tray_part():
    dk = ("plastic", "#242629")
    sa = ("brushed_steel", "#a8b0b8")
    p = [
        _box("floor", (400, 230, 5), (0, 0, 0), dk),
        _box("front_wall", (400, 10, 40), (0, 110, 17.5), sa),
        _box("rear_wall", (400, 10, 26), (0, -110, 10.5), sa),
        _box("left_wall", (10, 210, 32), (-195, 0, 13.5), sa),
        _box("right_wall", (10, 210, 32), (195, 0, 13.5), sa),
        _box("front_lip", (420, 14, 15), (0, 119, 37.5), sa),
        s3d.material(
            s3d.at(s3d.extrude("grate", s3d.rect(384, 212), 2, both=True), z=27.5),
            "plastic",
            color="#141416",
        ),
    ]
    return s3d.group("tray", *p)
