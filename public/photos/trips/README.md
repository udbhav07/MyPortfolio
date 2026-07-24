# Trip photos go here

Each trip gets its own folder, named after the trip's `slug` in `src/data/trips.json`:

```
public/photos/trips/
├── example-goa/
│   ├── beach.jpg
│   └── sunset.jpg
└── example-himalayas/
    └── summit.jpg
```

Steps to add a trip:

1. Create a folder here matching the `slug` you set in `src/data/trips.json`
2. Drop photos in it
3. List the exact filenames in that trip's `photos` array in the JSON

Photos that are listed in the JSON but missing from the folder show up as
placeholder tiles on the site — so you can fill things in gradually.

Tip: resize photos to ~1600px wide before adding (phone photos are 5–12 MB
each and will make the site slow).
