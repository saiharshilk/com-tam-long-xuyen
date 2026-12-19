# Cơm Tấm Long Xuyên

Use Node 24+ and npm ci, then npm run dev. For deployment run npm run lint, npm run build and npm start on a Next.js Node host. Set the host port via PORT. No API keys are needed. The embedded Google map requires internet access.

Edit app/data.ts for contact details, directions coordinates, Google snapshot, daily hours, reviews and menu highlights. Set order to a verified provider URL to enable the ordering link. Keep item order aligned with public/0.webp through 3.webp. Replace plate.webp with a transparent overhead cutout. The ingredient focus coordinates in app/Site.tsx depend on that composition. Scene.tsx contains procedural Three.js props.

Business information and review excerpts came from the supplied brief. Menu highlights and daily schedule reference [Restaurantji](https://www.restaurantji.com/ca/milpitas/pho-909-/). Before publication have the owner confirm hours including holidays, dishes, accompaniments, service options, review usage, prices and ordering provider. Refresh the static Google snapshot. No prices for individual dishes are inferred.

Images in sources are AI-generated illustrations created for this project, optimized as WebP. They do not document actual restaurant plates. Replace with owner-approved photos before launch. Original SVG and geometry are included. Fontsource fonts use SIL OFL, Lucide icons use ISC. See installed package licenses. Google embeds and links remain subject to Google terms.

With Chrome installed and the dev server on port 3017, node test.cjs captures responsive screenshots in /tmp.

## GitHub Pages

Push to main to publish https://saiharshilk.github.io/com-tam-long-xuyen/ through GitHub Actions. Run `NEXT_PUBLIC_BASE_PATH=/com-tam-long-xuyen npm run build` to reproduce the static export in out/. Update the workflow base path if the repository is renamed.
