import sand3d as s3d


def watch_winder_presentation_box():
    body = body_part()
    lid_frame = s3d.local(body, 0, -72.5, 100)
    lid = s3d.at(lid_part(), on=lid_frame)
    cradle_frame = s3d.local(body, 0, -52.5, 47)
    cradle = s3d.at(cradle_part(), on=cradle_frame)
    s3d.joint("body_to_lid", lid, lid_frame, kind="revolute", axis="+X", range=(0, 78))
    s3d.joint("body_to_cradle", cradle, cradle_frame, kind="continuous", axis="+Y")
    return s3d.assembly("watch_winder_presentation_box", body, lid, cradle)


def body_part():
    walnut = "#472b19"
    dark = "#2e1c12"
    suede = "#6b4f38"
    brass = "#9e824d"
    steel = "#a1a3a8"
    p = []

    def add(n, solid, c, x=0, y=0, z=0, rx=0, ry=0):
        p.append(s3d.material(s3d.at(solid, x=x, y=y, z=z, rx=rx, ry=ry), "plastic", color=c))

    add("shell_base", s3d.extrude("shell_base", s3d.rect(180, 145), 10, both=True), walnut, z=5)
    add("left_wall", s3d.extrude("left_wall", s3d.rect(8, 145), 90, both=True), walnut, x=-86, z=55)
    add(
        "right_wall", s3d.extrude("right_wall", s3d.rect(8, 145), 90, both=True), walnut, x=86, z=55
    )
    add("back_wall", s3d.extrude("back_wall", s3d.rect(164, 8), 90, both=True), dark, y=-68.5, z=55)
    add(
        "front_wall",
        s3d.extrude("front_wall", s3d.rect(164, 12), 90, both=True),
        dark,
        y=66.5,
        z=55,
    )
    add(
        "base_liner",
        s3d.extrude("base_liner", s3d.rect(154, 117), 3, both=True),
        suede,
        y=4,
        z=11.5,
    )
    add(
        "front_inner_pad",
        s3d.extrude("front_inner_pad", s3d.rect(154, 20), 40, both=True),
        suede,
        y=46,
        z=30,
    )
    add(
        "spindle_mount",
        s3d.extrude("spindle_mount", s3d.circle(36), 12, both=True),
        brass,
        y=-60.5,
        z=47,
        rx=90,
    )
    add(
        "spindle_bushing",
        s3d.extrude("spindle_bushing", s3d.circle(22), 4, both=True),
        steel,
        y=-52.5,
        z=47,
        rx=90,
    )
    return s3d.group("body", *p)


def lid_part():
    dark = "#2e1c12"
    p = []

    def add(n, solid, x=0, y=0, z=0):
        p.append(s3d.material(s3d.at(solid, x=x, y=y, z=z), "plastic", color=dark))

    add("rear_frame", s3d.extrude("rear_frame", s3d.rect(180, 14), 9, both=True), y=7, z=4.5)
    add("front_frame", s3d.extrude("front_frame", s3d.rect(180, 14), 9, both=True), y=131, z=4.5)
    add(
        "left_frame",
        s3d.extrude("left_frame", s3d.rect(14, 131), 9, both=True),
        x=-83,
        y=72.5,
        z=4.5,
    )
    add(
        "right_frame",
        s3d.extrude("right_frame", s3d.rect(14, 131), 9, both=True),
        x=83,
        y=72.5,
        z=4.5,
    )
    glass = s3d.material(
        s3d.at(s3d.extrude("glass_panel", s3d.rect(156, 121), 3, both=True), y=72.5, z=1.5),
        "glass",
        color="#b2c4d1",
        opacity=0.28,
    )
    p.append(glass)
    return s3d.group("lid", *p)


def cradle_part():
    steel = "#a1a3a8"
    brass = "#9e824d"
    cushion = "#33241a"
    suede = "#6b4f38"
    p = []

    def add(n, solid, c, x=0, y=0, z=0, rx=0, ry=0):
        p.append(s3d.material(s3d.at(solid, x=x, y=y, z=z, rx=rx, ry=ry), "plastic", color=c))

    add("spindle", s3d.extrude("spindle", s3d.circle(7), 18, both=True), steel, y=9, rx=90)
    add("hub_collar", s3d.extrude("hub_collar", s3d.circle(28), 12, both=True), steel, y=22, rx=90)
    add("rotor_plate", s3d.extrude("rotor_plate", s3d.circle(72), 8, both=True), brass, y=32, rx=90)
    add(
        "cushion_saddle",
        s3d.extrude("cushion_saddle", s3d.rect(30, 20), 42, both=True),
        cushion,
        y=44,
    )
    add("cushion_core", s3d.extrude("cushion_core", s3d.rect(54, 32), 50, both=True), cushion, y=56)
    add(
        "cushion_top_roll",
        s3d.extrude("cushion_top_roll", s3d.circle(26), 54, both=True),
        cushion,
        y=56,
        z=25,
        ry=90,
    )
    add(
        "cushion_bottom_roll",
        s3d.extrude("cushion_bottom_roll", s3d.circle(26), 54, both=True),
        cushion,
        y=56,
        z=-25,
        ry=90,
    )
    add(
        "retaining_band",
        s3d.extrude("retaining_band", s3d.rect(14, 34), 66, both=True),
        suede,
        y=57,
    )
    return s3d.group("cradle", *p)
