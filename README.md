# Gablewick

Build whole cities for Minecraft, by the click or by the district.

Drag out an area and it fills with streets and buildings, or place a single room and the walls, roofs, doors and furniture sort themselves out around it. Cities export as `.schem`, `.litematic` and `.schematic` files for WorldEdit and Litematica.

![A city where every district has its own theme](docs/city.png)

| | |
|---|---|
| ![The high-rise middle of a modern city](docs/modern-city.png) | ![A medieval city on a river](docs/medieval-city.png) |
| ![A city at night](docs/city-night.png) | ![A medieval harbour town under a castle](docs/medieval.png) |
| ![A Japanese town](docs/japanese.png) | ![A cyberpunk town at night](docs/cyberpunk.png) |
| ![A seaside town at sunset](docs/sunset.png) | ![Walking through a street](docs/street.png) |
| ![A Nordic village](docs/nordic.png) | ![A steampunk town](docs/steampunk.png) |
| ![Inside a furnished building](docs/inside.png) | ![A desert town](docs/desert.png) |

## What it does

- **Whole cities** in one go: pick a size up to 450 by 450 blocks, a theme or a mix, and get avenues, a dense centre, quieter outskirts, parks, squares and a river with bridges
- **Districts**: drag out an area for houses, town, city centre, high-rise, workshops, a square or a park. Each one joins on to the streets beside it
- **Streets** in three widths, with pavements, lamps, crossings where they meet and bridges over water
- **A map of 480 by 480 blocks**, 96 high. Only the area round an edit is rebuilt, so large cities stay quick to work on
- **Eight themes** that mix freely: medieval, modern, Japanese, desert, seaside, cyberpunk, Nordic and steampunk
- **Landmarks**: whole buildings in one click, from a cottage or castle to a pyramid, Ferris wheel, clock hall or airship dock
- **Three room sizes** that join up into one building
- **Tools** for terrain, water, stairs, bridges at any angle, decks, canopies, paths and decorations
- **56 discoveries**: designs that appear only when you build in certain shapes, such as a town gate between two towers
- **Furnished rooms**, with a cutaway to look inside and a mode for walking around on foot
- **Any time of day**, from sunrise to a starry night, with chimney smoke and moving water
- **Copy** whole buildings, or start from a **random town** or a small example
- **Export** the whole city or just one building
- **Minecraft 1.12.2 to 26.4.1**: only blocks from the version you pick are used
- A **block list** counted in stacks, for building by hand

## Run it

**In a browser:** open `ui/index.html`. Nothing to install.

**As a desktop app** (it can export straight into your Minecraft, CurseForge, Modrinth or Prism folders), with [Node.js](https://nodejs.org) 22.12 or newer:

```
npm install
npm start
```

`npm run package` makes a portable Windows app in `dist/`.

## Controls

| | |
|---|---|
| Left click | Place |
| Right click | Remove |
| Drag | Look around; with District, Street, Terrain, Stairs, Bridge, Deck, Canopy and Path it draws, so use right-drag |
| Shift + drag, middle drag | Move the view |
| Wheel | Zoom |
| `[` `]` | Size of the next piece |
| `1` to `9` | Pick an option |
| `R` | Turn a decoration, landmark or copy |
| `F` | Walk around |
| `Ctrl+Z`, `Ctrl+Y` | Undo, redo |

Tools: `T` terrain, `B` build, `L` landmarks, `I` district, `U` street, `S` stairs, `G` bridge, `K` deck, `O` canopy, `P` path, `D` decorate, `C` paint, `V` copy, `E` erase.

## Load a city in Minecraft

- **WorldEdit:** put the file in `config/worldedit/schematics` (mod) or `plugins/WorldEdit/schematics` (server), then type `//schem load my_town` and `//paste -a`.
- **Litematica:** put the file in `.minecraft/schematics`, press M and choose Load Schematics.

A large city is several hundred thousand blocks. Save your world first, and with WorldEdit on a server raise the block limit with `//limit`, or place it with Litematica.

Pick the Minecraft version you play before exporting. WorldEdit refuses files made for a newer version.

## Work on the code

| Folder | What is in it |
|---|---|
| `src/core` | The generator, the city planner, block versions and schematic writers. No screen needed. |
| `src/app` | Drawing, tools, interface and walking |
| `ui` | The finished page. `core.js` and `app.js` are built from `src`, so edit those instead. |
| `main.js`, `preload.js` | The desktop window and access to Minecraft folders |
| `test` | Checks for the generator and the three formats |

`npm run build` joins the source files, and `npm test` builds and checks them.

## Credits

Inspired by Townscaper. Uses [three.js](https://threejs.org) (MIT) and the fonts Alegreya Sans and Grenze Gotisch (SIL Open Font License); their licences are in `ui`.

Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
