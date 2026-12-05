# WorldBuild
A worldbuilding project

Web: https://krepicz.github.io/WorldBuild/

## Datový model

Svět (`World`) obsahuje jednu nebo více vrstev (`Layer`). Každá vrstva má
vstupní a výstupní parametry (`Parameter`), druh (`kind`) a výpočet (`Computation`).

- Vizuální přehled: [structures.html](structures.html)
- Typy a konstruktory: [js/model.js](js/model.js)
- JSON Schema: [schema/world.schema.json](schema/world.schema.json)
- Příklad: [data/example-world.json](data/example-world.json)
