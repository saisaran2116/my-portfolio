import sand3d as s3d
import math


def swivel_lounge_chair():
    base = pedestal_base()
    seat = s3d.at(seat_shell(), on=s3d.local(base, 0, 0, 340))
    s3d.joint("pedestal_swivel", seat, s3d.local(base, 0, 0, 340), kind="continuous", axis="+Z")
    back = s3d.at(backrest(), on=s3d.local(seat, 0, -330, 135))
    s3d.joint(
        "seat_to_backrest",
        back,
        s3d.local(seat, 0, -330, 135),
        kind="revolute",
        axis="+X",
        range=(0, math.degrees(0.8)),
    )
    leg = s3d.at(leg_panel(), on=s3d.local(seat, 0, 310, 55))
    s3d.joint(
        "seat_to_leg_panel",
        leg,
        s3d.local(seat, 0, 310, 55),
        kind="revolute",
        axis="+X",
        range=(0, math.degrees(1.25)),
    )
    return s3d.assembly("swivel_lounge_chair", base, seat, back, leg)


def pedestal_base():
    o = s3d.revolve(
        "chair_pedestal_body",
        [
            (0, 0),
            (340, 0),
            (340, 18),
            (300, 32),
            (220, 50),
            (140, 90),
            (110, 180),
            (110, 290),
            (170, 314),
            (200, 340),
            (0, 340),
        ],
    )
    s3d.material(o, "painted_metal", color="#2e3036")
    return s3d.group("pedestal_base", o)


def seat_shell():
    sections = []
    for w, h, y, z, rad in [
        (540, 82, 295, 83, 30),
        (660, 110, 100, 86, 45),
        (720, 128, -90, 83, 50),
        (640, 110, -300, 88, 40),
    ]:
        sections.append(s3d.at(s3d.rect(w, h, r=rad), on=s3d.Frame((0, y, z), normal=(0, 1, 0))))
    shell = s3d.loft("chair_seat_shell", *sections)
    s3d.material(shell, "fabric", color="#ada397")
    tray = s3d.at(s3d.extrude("seat_undertray", s3d.rect(600, 500), 60, both=True), z=30)
    s3d.material(tray, "plastic", color="#787067")
    left = s3d.at(
        s3d.extrude("left_seat_bolster", s3d.rect(100, 340), 90, both=True), x=-285, y=10, z=75
    )
    right = s3d.at(
        s3d.extrude("right_seat_bolster", s3d.rect(100, 340), 90, both=True), x=285, y=10, z=75
    )
    s3d.material(left, "fabric", color="#ada397")
    s3d.material(right, "fabric", color="#ada397")
    hub = s3d.at(s3d.extrude("seat_swivel_hub", s3d.circle(240), 40, both=True), z=20)
    s3d.material(hub, "steel", color="#878c94")
    rear = s3d.at(s3d.extrude("rear_hinge_bridge", s3d.rect(600, 80), 50, both=True), y=-290, z=70)
    a = s3d.at(
        s3d.extrude("left_back_hinge_cheek", s3d.rect(70, 40), 30, both=True), x=-225, y=-323, z=103
    )
    b = s3d.at(
        s3d.extrude("right_back_hinge_cheek", s3d.rect(70, 40), 30, both=True), x=225, y=-323, z=103
    )
    front = s3d.at(s3d.extrude("front_hinge_bridge", s3d.rect(540, 80), 34, both=True), y=285, z=17)
    for o in (rear, a, b, front):
        s3d.material(o, "plastic", color="#787067")
    return s3d.group("seat_shell", shell, tray, left, right, hub, rear, a, b, front)


def backrest():
    tube = s3d.at(s3d.extrude("back_hinge_tube", s3d.circle(36), 600, both=True), ry=90)
    s3d.material(tube, "steel", color="#878c94")
    sections = []
    for w, d, z, y, rad in [
        (620, 115, 0, -45, 30),
        (700, 108, 250, -60, 42),
        (660, 95, 470, -78, 38),
        (540, 80, 650, -98, 30),
    ]:
        sections.append(s3d.at(s3d.rect(w, d, r=rad), z=z, y=y))
    shell = s3d.at(s3d.loft("chair_back_shell", *sections), rx=math.degrees(0.18))
    s3d.material(shell, "fabric", color="#ada397")
    return s3d.group("backrest", tube, shell)


def leg_panel():
    tube = s3d.at(s3d.extrude("leg_hinge_tube", s3d.circle(32), 560, both=True), ry=90)
    s3d.material(tube, "steel", color="#878c94")
    left = s3d.at(
        s3d.extrude("left_leg_link", s3d.rect(30, 50), 100, both=True), x=-295, y=22, z=-60
    )
    right = s3d.at(
        s3d.extrude("right_leg_link", s3d.rect(30, 50), 100, both=True), x=295, y=22, z=-60
    )
    s3d.material(left, "plastic", color="#787067")
    s3d.material(right, "plastic", color="#787067")
    sections = []
    for w, d, z, y, rad in [
        (540, 60, -15, 55, 20),
        (580, 60, -210, 72, 26),
        (540, 58, -405, 95, 22),
    ]:
        sections.append(s3d.at(s3d.rect(w, d, r=rad), z=z, y=y))
    shell = s3d.loft("chair_leg_panel", *sections)
    s3d.material(shell, "fabric", color="#ada397")
    return s3d.group("leg_panel", tube, left, right, shell)
