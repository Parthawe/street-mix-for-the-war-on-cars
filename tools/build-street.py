"""Export an original curb and crossing study as a browser-ready GLB."""
from pathlib import Path
import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)

def material(name, color):
    result = bpy.data.materials.new(name)
    result.diffuse_color = (*color, 1)
    return result

ink = material("Asphalt", (0.25, .29, .30))
stone = material("Stone", (.67, .53, .36))
white = material("Road paint", (.94, .87, .69))
clay = material("Terracotta", (.56, .20, .12))
blue = material("Slate blue", (.13, .30, .32))
leaf = material("Park green", (.24, .33, .13))
wood = material("Timber", (.41, .25, .13))
cream = material("Canvas", (.92, .77, .51))

def box(name, x, y, height, width, depth, thickness, finish, group=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, height + thickness / 2))
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = (width, depth, thickness)
    obj.data.materials.append(finish)
    if group:
        obj.parent = group
    return obj

def group(name):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    return obj

existing = group("Existing")
market = group("Market")
box("Road", 0, 0, 0, 17, 8, .15, ink)
box("North sidewalk", 0, 3.5, .15, 17, 1, .18, stone)
box("South sidewalk", 0, -3.5, .15, 17, 1, .18, stone)
box("Park", 5.6, 3.55, .33, 4, .75, .04, leaf)
for index, x in enumerate([-7, -4.7, -2.4, -.1, 2.2]):
    box("Lane stripe", x, -.3, .155, 1.15, .06, .015, white)
    if index < 4:
        box("Parked car", x + .65, 2.2, .16, 1.5, .72, .42, [clay, blue, cream, blue][index], existing)
        box("Car roof", x + .72, 2.2, .58, .76, .55, .22, ink, existing)
        box("Front windscreen", x + 1.04, 2.2, .59, .1, .47, .16, blue, existing)
for x in [-5.8, -2.5, .8]:
    box("Market platform", x, 2.16, .16, 2.7, 1.32, .12, stone, market)
    box("Stall counter", x - .55, 2.24, .29, .93, .5, .57, wood, market)
    for dx in [-.48, .48]:
        for dy in [-.24, .24]:
            box("Awning post", x - .55 + dx, 2.24 + dy, .83, .045, .045, .68, wood, market)
    for i in range(6):
        box("Striped awning", x - 1.06 + .205 * i, 2.24, 1.52, .205, .78, .08, clay if i % 2 else cream, market)
    box("Table", x + .56, 2.13, .77, .55, .56, .08, wood, market)
    box("Table stand", x + .56, 2.13, .28, .1, .1, .49, wood, market)
    for side in [-1, 1]:
        box("Bench", x + .56, 2.13 + side * .47, .57, .58, .17, .07, blue, market)
    box("Planter", x + 1.12, 2.58, .28, .27, .24, .25, clay, market)
    box("Plant", x + 1.12, 2.58, .51, .23, .2, .19, leaf, market)
for side in [-1, 1]:
    box("Curb extension", 6.35, side * 2.6, .15, 2, 1.1, .19, stone, market)
    box("Tactile strip", 6.35, side * 2.16, .345, .9, .12, .025, clay, market)
for i in range(-5, 6):
    box("Original crossing stripe", 6.35, i * .48, .157, .9, .23, .02, white, existing)
    if abs(i) <= 4:
        box("Short crossing stripe", 6.35, i * .43, .157, .9, .23, .02, white, market)
for x, shade in [(-6.8, clay), (-3.6, stone), (0, blue), (3.15, cream)]:
    box("Facade", x, 3.78, .32, 2.7, .42, 1.9, shade)
    for dx in [-.8, 0, .8]:
        box("Upper window", x + dx, 3.54, 1.6, .35, .08, .34, cream)
    box("Shop front", x, 3.53, .33, 1.65, .1, .73, ink)
    box("Lintel", x, 3.46, 1.12, 2, .18, .1, cream)
output = Path(__file__).resolve().parents[1] / "assets" / "market.glb"
output.parent.mkdir(exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(output), export_format="GLB")
