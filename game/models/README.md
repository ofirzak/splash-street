# Your own Blender models

1. In Blender, work in metres. The heroes are about 1.6 tall. The front of the model must face you in front view (Numpad 1).
2. Choose File > Export > glTF 2.0, format **glTF Binary (.glb)**. Leave **Compression** off, because the game cannot read compressed meshes.
3. Put the file in this folder and add it to `models.json`.
4. Run `npm test`. It checks the list and warns about models too heavy for a tablet.

## The list

```json
{ "models": [
  { "file": "bench.glb", "at": [[9, 11, -90], [-3, 21.5, 180]] },
  { "file": "my-car.glb", "replace": "car" },
  { "file": "sleigh.glb", "at": [[-30, 22.5, 0]], "height": 1.2, "season": "winter" }
] }
```

Every model needs `at` or `replace`.

- `at`: places to stand, each `[x, z, turn in degrees]`. Home street runs along z = 26, the playground is near 1, 12, the market fountain is at 36, 24 and the pool at 24, -24.
- `replace`: takes the place of every `car`, `tree`, `lamp`, `hydrant` or `snowpile`, or of a launcher: `ducky`, `pump`, `shower`, `whale`. It is resized to fit. A launcher's nozzle must be at the front.
- `height`: height in metres. Leave it out to keep Blender's size, or for `replace`, the size of what it replaces.
- `season`: `"summer"` or `"winter"`. Leave it out for both.
- `solid`: `false` lets players walk through it.

## What is kept

Shapes, plain colours, colour pictures, painted vertex colours, see-through and glowing materials. The game redraws them with its own ink look. Lights, cameras and animations are ignored. A replaced launcher keeps its old picture on the button. Heroes and rivals cannot be replaced.

`bench.glb` is an example. `board/example-bench.py` is the Blender script that made it.
