# Kova Pages preview

Use Node 22 or 24. Run `npm ci` and `npm run build` in this directory. Commit the generated `../preview` with the sources. The existing root site and the separate docs deployment stay unchanged.

The prebuild script fetches a pinned commit of kova-pl/docs, extracts the Chinese Markdown chapters and the Kova TextMate grammar into the ignored src/generated directory, and leaves the upstream working tree unchanged. To test a new revision, set DOCS_REF to the full commit SHA. To build offline with a local clone, set DOCS_DIR to its path, e.g. DOCS_DIR=../../docs npm run build. Update the default revision in include.mjs after review.

Astro compiles chapters at build time. The two upstream MDX landing pages are replaced by this site's localized indexes. Full chapters are Chinese. English pages link to Chinese chapters until translations exist. The blog posts are samples.
