import sand3d as s3d
import math


def handheld_camcorder():
    body = body_part()
    lens = lens_barrel()
    f_lens = s3d.local(body, 65, 0, 10)
    lens = s3d.at(lens, on=f_lens)
    s3d.joint("body_to_lens", lens, f_lens, kind="continuous", axis="+X")
    display = display_panel()
    f_display = s3d.local(body, -20, -36, 0)
    display = s3d.at(display, on=f_display)
    s3d.joint(
        "body_to_display",
        display,
        f_display,
        kind="revolute",
        axis="-Z",
        range=(0, math.degrees(2.2)),
    )
    return s3d.assembly("handheld_camcorder", body, lens, display)


def body_part():
    return s3d.group(
        "body",
        s3d.material(
            s3d.extrude("main_shell", s3d.rect(110, 64), 68, both=True), "plastic", color="#2b2e33"
        ),
        s3d.material(
            s3d.at(s3d.extrude("front_block", s3d.rect(14, 48), 52, both=True), x=58, z=8),
            "plastic",
            color="#3d4047",
        ),
        s3d.material(
            s3d.at(s3d.extrude("top_hump", s3d.rect(48, 28), 14, both=True), x=-5, z=41),
            "plastic",
            color="#3d4047",
        ),
        s3d.material(
            s3d.at(s3d.extrude("rear_battery", s3d.rect(22, 46), 58, both=True), x=-62, z=-2),
            "plastic",
            color="#3d4047",
        ),
        s3d.material(
            s3d.at(
                s3d.extrude("display_hinge_mount", s3d.rect(10, 4), 52, both=True), x=-20, y=-30
            ),
            "plastic",
            color="#3d4047",
        ),
        s3d.material(
            s3d.at(
                s3d.extrude("strap_front_anchor", s3d.rect(18, 8), 26, both=True), x=30, y=32, z=3
            ),
            "rubber",
            color="#171719",
        ),
        s3d.material(
            s3d.at(
                s3d.extrude("strap_rear_anchor", s3d.rect(18, 8), 30, both=True), x=-34, y=32, z=6
            ),
            "rubber",
            color="#171719",
        ),
        s3d.material(
            s3d.at(s3d.extrude("hand_strap", s3d.rect(74, 6), 28, both=True), x=-2, y=35, z=5),
            "rubber",
            color="#171719",
        ),
        s3d.material(
            s3d.at(s3d.extrude("strap_pad", s3d.rect(26, 4), 20, both=True), x=-4, y=38, z=5),
            "plastic",
            color="#3d4047",
        ),
    )


def lens_barrel():
    return s3d.group(
        "lens_barrel",
        s3d.material(
            s3d.at(s3d.extrude("rear_mount", s3d.circle(48), 10, both=True), x=5, ry=90),
            "aluminium",
            color="#737579",
        ),
        s3d.material(
            s3d.at(s3d.extrude("zoom_ring", s3d.circle(42), 22, both=True), x=21, ry=90),
            "plastic",
            color="#0f1012",
        ),
        s3d.material(
            s3d.at(s3d.extrude("front_barrel", s3d.circle(36), 20, both=True), x=42, ry=90),
            "plastic",
            color="#0f1012",
        ),
        s3d.material(
            s3d.at(s3d.extrude("front_trim", s3d.circle(44), 5, both=True), x=54.5, ry=90),
            "aluminium",
            color="#737579",
        ),
        s3d.material(
            s3d.at(s3d.extrude("front_glass", s3d.circle(30), 2, both=True), x=57.5, ry=90),
            "glass",
            color="#080a0d",
        ),
        s3d.material(
            s3d.at(s3d.extrude("zoom_rib", s3d.rect(12, 4), 3, both=True), x=20, z=21),
            "aluminium",
            color="#737579",
        ),
    )


def display_panel():
    return s3d.group(
        "display_panel",
        s3d.material(
            s3d.extrude("hinge_barrel", s3d.circle(7), 50, both=True), "plastic", color="#3d4047"
        ),
        s3d.material(
            s3d.at(s3d.extrude("hinge_arm", s3d.rect(12, 7), 40, both=True), x=6, y=0.5),
            "plastic",
            color="#3d4047",
        ),
        s3d.material(
            s3d.at(s3d.extrude("panel_back", s3d.rect(72, 4.5), 50, both=True), x=46, y=1.75),
            "plastic",
            color="#333336",
        ),
        s3d.material(
            s3d.at(s3d.extrude("screen", s3d.rect(56, 1.2), 38, both=True), x=46, y=3.1),
            "glass",
            color="#080a0d",
        ),
    )
