import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const input = resolve(root, 'src/tailwind.css');
const output = resolve(root, 'src/generated-tailwind.css');

export async function compileTailwind() {
  const source = await readFile(input, 'utf8');
  const result = await postcss([tailwindcss()]).process(source, { from: input, to: output });
  await writeFile(output, result.css);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await compileTailwind();
}
