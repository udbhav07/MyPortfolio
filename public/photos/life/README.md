# Photos for the Life page

Each moment (trip, trek, hackathon, competition...) gets its own folder,
named after the moment's `slug` in `src/data/life.json`:

```
public/photos/life/
├── north-sikkim/
│   ├── gurudongmar-lake.jpg
│   └── zero-point.jpg
├── agglomeration-hackathon/
│   └── team.jpg
└── inter-iit-kanpur/
    └── dish.jpg
```

Steps to add a moment:

1. Create a folder here matching the `slug` you set in `src/data/life.json`
2. Drop photos in it
3. List the exact filenames in that moment's `photos` array in the JSON

Photos that are listed in the JSON but missing from the folder show up as
placeholder tiles on the site — so you can fill things in gradually.

Tip: resize photos to ~1600px wide before adding (phone photos are 5–12 MB
each and will make the site slow).
