# HackJNU 5.0

Next.js App Router site for the School of Engineering, JNU. The home page is prerendered. It needs no database, API keys or external font service.

## Update links before launch

Edit the exported `links` object in [app/event.ts](app/event.ts) and redeploy. Set `whatsapp` and `discord` to the full public invite URLs. An empty string shows an email invite request. Check the Instagram and LinkedIn handles carried over from the previous site. Update `website` if the public domain changes. Keep private tokens out of the file.

Check the [Devfolio overview](https://hackjnu5.devfolio.co/) and [schedule](https://hackjnu5.devfolio.co/schedule) before changing dates. Times in the config have explicit IST offsets. The countdown and calendar use these timestamps. The application button switches to the event page at the deadline. Editorial copy lives in the relevant section components. The eight existing themes have example prompts and can be updated in [Tracks.tsx](components/Tracks.tsx) when the briefs are published.

## Development

Use Node 22 or 24 and npm. Run `npm ci`, then `npm run dev`. Run `npm run lint` and `npm run build` before deploying. The default production build supports Vercel and `npm start`.

For standalone static hosting, run the following and serve the contents of `out/` from the domain root.

```sh
STATIC_EXPORT=1 npm run build
node tests/export.mjs
```

## Artwork and performance

The desert illustration has separate desktop and portrait WebP sources. The emblem, citadel, gate and prize stone are optimized from the existing repository artwork. Space Grotesk and Dune Rise are local, with licenses in app/fonts. The track visualization projects a rotating 3D mesh to canvas only when visible. Motion follows the visitor’s reduced-motion preference. Native links and scrolling keep the core event information accessible without the visual effects.
