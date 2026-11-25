import {rmSync} from 'node:fs';
import {chmod} from 'node:fs/promises';
import {build} from 'esbuild';

// One self-contained file: commander and zod are bundled, so `npx @kinetune/cli` has no install-time dependencies.
rmSync('dist',{recursive:true,force:true});
await build({
  entryPoints:['src/main.ts'],outfile:'dist/kinetune.mjs',bundle:true,platform:'node',target:'node20',format:'esm',
  banner:{js:'#!/usr/bin/env node\nimport {createRequire as __kinetuneRequire} from "node:module";const require=__kinetuneRequire(import.meta.url);'},
  minify:false,legalComments:'none',
});
await chmod('dist/kinetune.mjs',0o755);
console.log('built dist/kinetune.mjs');
