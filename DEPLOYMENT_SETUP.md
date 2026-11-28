# Deployment Setup Guide

Templates are uploaded to the Cloudflare R2 bucket `vibesdk-templates` from a local machine. There is no GitHub Action, so no repository secrets are needed.

## Requirements

- This repository cloned next to `vibezai` (for example `~/Developer/vibezai-templates` and `~/Developer/vibezai`)
- Python 3 with PyYAML, and Bun
- A Wrangler login with access to the bucket (`bunx wrangler login`, run once from `vibezai`)

## Upload

From the `vibezai` folder:

```bash
bun run templates:upload
```

The command pulls this repository, generates every template into `build/`, refreshes `template_catalog.json` and the `bun.lock` files in `definitions/`, zips each template and uploads the zips and the catalog to R2.

If the run changes `template_catalog.json` or any `bun.lock`, commit those files so the repository matches what was uploaded.

## Bucket layout

```
vibesdk-templates/
├── template_catalog.json
└── <template-name>.zip
```

## Troubleshooting

- **Authentication error**: run `bunx wrangler whoami` from `vibezai` and log in again if needed.
- **Bucket not found**: check the `TEMPLATES_BUCKET` entry in `vibezai/wrangler.jsonc`.
- **Template generation fails**: run `python3 tools/generate_templates.py --clean` here to see the full error.
