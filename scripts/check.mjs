// Guardrail tests for the site. Run: npm test (builds first, then checks dist/).
import { readFileSync, existsSync } from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const cv = JSON.parse(readFileSync('content/cv.json', 'utf8'));
const schema = JSON.parse(readFileSync('.ai/schemas/cv.schema.json', 'utf8'));
let failed = 0;
const check = (name, problems) => {
  console.log(`${problems.length ? 'FAIL' : 'PASS'}  ${name}`);
  for (const p of problems) console.log(`      - ${p}`);
  if (problems.length) failed++;
};

// Read a built page as plain text (HTML entities decoded) so titles like "R&D" match.
const page = (route) => {
  const file = `dist/${route}/index.html`;
  if (!existsSync(file)) return null;
  return readFileSync(file, 'utf8')
    .replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>');
};
const missingOn = (route, items) => {
  const html = page(route);
  if (html === null) return [`page /${route} does not exist`];
  return items.filter((t) => !html.includes(t)).map((t) => `"${t}" not on /${route}`);
};

// 1. cv.json matches the schema
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const valid = ajv.validate(schema, cv);
check('cv.json matches schema', valid ? [] : ajv.errors.map((e) => `${e.instancePath || '/'} ${e.message}`));

// 2–4. data from cv.json actually appears on the built pages
const projects = cv.projects ?? [];
check('every project on /portfolio', missingOn('portfolio', projects.map((p) => p.title)));
check('every AI project on /ai', missingOn('ai', projects.filter((p) => p.tags?.includes('AI')).map((p) => p.title)));
check('every job role on /cv', missingOn('cv', (cv.experience ?? []).map((e) => e.role)));

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);