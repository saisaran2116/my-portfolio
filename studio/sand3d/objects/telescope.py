import sand3d as s3d


def tabletop_telescope():
    base = tripod_base()
    head = tripod_head()
    f = s3d.local(base, 0, 0, 145)
    head = s3d.at(head, on=f)
    s3d.joint("azimuth_joint", head, f, kind="continuous", axis="+Z")
    tube = telescope_tube()
    f = s3d.local(head, 0, 0, 150)
    tube = s3d.at(tube, on=f)
    s3d.joint("altitude_joint", tube, f, kind="revolute", axis="-Y", range=(-20.0535, 60.1606))
    return s3d.assembly("tabletop_telescope", base, head, tube)


def cyl(name, d, h, x=0, y=0, z=0, rx=0, ry=0):
    ob = s3d.extrude(name, s3d.circle(d), h, both=True)
    return s3d.at(ob, x=x, y=y, z=z, rx=rx, ry=ry)


def tripod_base():
    hub = cyl("tripod_base", 50, 40, z=125)
    knob = cyl("azimuth_knob", 10, 10, x=28, z=125, ry=90)
    legs = []
    for i, a in enumerate((0, 120, 240)):
        leg = cyl("leg%d" % i, 16, 150, x=30, z=65, ry=-30)
        legs.append(s3d.transform(leg, rz=a))
    s3d.join(hub, knob, *legs)
    s3d.material(hub, "steel", color="#666666")
    return s3d.group("tripod_base", hub)


def tripod_head():
    base = cyl("head_base", 50, 10, z=5)
    left = s3d.at(s3d.extrude("left_arm", s3d.rect(30, 10), 160, both=True), y=20, z=90)
    right = s3d.at(s3d.extrude("right_arm", s3d.rect(30, 10), 160, both=True), y=-20, z=90)
    knob = cyl("altitude_knob", 12, 10, y=-30, z=150, rx=90)
    s3d.join(base, left, right, knob)
    s3d.material(base, "steel", color="#666666")
    return s3d.group("tripod_head", base)


def telescope_tube():
    main = cyl("main_tube", 28, 200, ry=90)
    trunnion = cyl("trunnions", 10, 30, rx=90)
    dew = cyl("dew_shield", 36, 60, x=100, ry=90)
    eye_tube = cyl("eyepiece_tube", 10, 40, x=-120, ry=90)
    eye = cyl("eyepiece", 16, 15, x=-147.5, ry=90)
    finder = cyl("finder_tube", 8, 60, x=20, z=20, ry=90)
    finder_eye = cyl("finder_eyepiece", 12, 10, x=-15, z=20, ry=90)
    stalk = s3d.at(s3d.extrude("finder_stalk", s3d.rect(10, 2), 10, both=True), x=20, z=15)
    s3d.join(main, trunnion, dew, eye_tube, eye, finder, finder_eye, stalk)
    s3d.material(main, "steel", color="#666666")
    return s3d.group("telescope_tube", main)
