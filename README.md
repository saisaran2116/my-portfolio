# Courtyard House

Gaddanti Sai Saran’s interactive 3D portfolio. Walk through the courtyard and study to browse the portfolio book, explore projects on the desk computer, and interact with the room.

[Open the live portfolio on Vercel](https://saran-courtyard-studio.vercel.app/)

## Explore the studio

- Click the door or **Enter studio** to go inside.
- Use **W**, **A**, **S**, and **D** to walk. Drag to look around or use the left and right arrow keys to turn.
- Choose **Next stop** for the guided tour, or click the book, computer, chair, and room controls to interact with them.

## Run locally

```sh
npm ci
npm start
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). The scene requires a browser with WebGL.

## Build and deploy

Run `npm run build` to prepare the static site in `dist/`. The scene code, styling, and assets are tracked under `dist/`. The build assembles the Three.js and daisyUI dependencies in `dist/vendor/`.

For a Vercel build, use `npm run build` as the build command and `dist` as the output directory.

The editable Blender files and Sand3D sources are in `studio/`. [3D model credits](dist/assets/model-credits.txt)
