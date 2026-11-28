# Saad Portfolio

Next.js App Router portfolio with Sanity Studio at /studio. Existing public routes, components, styles and animations are retained.

## Development

Use Node.js 22.12 or newer.

1. Run npm install.
2. Optionally copy .env.example to .env.local to override the project ID and dataset. The configured defaults are project 0vfezz6y and dataset production.
3. Run npm run dev.
4. Open http://localhost:3000 for the portfolio or http://localhost:3000/studio for the editor.

In Sanity Manage, add http://localhost:3000 as a CORS origin with credentials allowed. Add the deployed website origin when deploying.

## Import existing content

Run these commands from the repository root:

    npm run cms:login
    npm run cms:import

The login opens Sanity authentication. The import prepares 16 documents (one portfolio document and 15 projects), uploads existing local portraits, company logos, project screenshots and the resume PDF, then imports missing documents. Stable IDs and --missing preserve existing document text on reruns. Asset references are reattached from the import bundle, so rerunning can restore the original images; use the import for initial migration. Existing Cloudinary URLs remain as migration fallbacks. The generated .sanity-import.ndjson contains machine-specific file URLs and is ignored by Git.

To prepare the import without uploading anything, run npm run cms:prepare.

Do the first import before editing content in Studio. If you create the singleton portfolio document before importing, --missing preserves that document; images not yet uploaded can still be added manually in Studio.

## Editing

Open /studio and sign in. Portfolio content contains tabs for site settings, hero, headings, skills, experience, services, education, About, footer, SEO and interface labels. Upload the resume under Site settings. Projects are separate documents in the sidebar; set Featured to show one on the home page and use Display order to sort them. Arrays such as skills, jobs, social links and screenshots can be dragged to reorder.

Click Publish after editing. The frontend reads only published content, fetched on the server with a 60-second cache. Under production traffic, the first request after that period triggers a refresh; a subsequent request displays the update. No rebuild is needed. During development, a hard refresh may be needed after publishing.

The public dataset requires no read token. Writing requires a signed-in Sanity user. Never put write tokens in NEXT_PUBLIC variables or commit them.

## Structure

- src/app/(portfolio): public routes, metadata, and portfolio layout
- src/app/studio: isolated Studio layout and catch-all editor route
- src/content: server query, context, fallback content, icon registry and normalization
- sanity/schema.js: editor content schemas
- sanity.config.js and sanity.cli.js: Studio and CLI configuration
- scripts/prepare-sanity-import.mjs: repeatable content and asset migration preparation

Bundled content is used before import or when a CMS request fails. Successfully fetched empty arrays stay empty, so removing content in Studio does not restore deleted entries. An outage fallback can show the original bundled content rather than the last edited version.

The Studio version and its UI dependency are pinned to work with this Next.js release. Review compatibility before upgrading them.

## Verification

    npm run test:content
    npm run build

The legacy Firebase hosting configuration still points to the old placeholder. Deploy this as a Next.js application with a Node runtime; Firebase static hosting alone cannot run the server rendering and revalidation used here. Hosting changes are outside this CMS integration.
