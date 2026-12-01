// Copies draw.io's shape code into src/vendor/drawio/, unchanged, so draw.io's own code draws its shapes.
//   node scripts/vendor-drawio-shapes.mjs <draw.io checkout>
// draw.io's files are classic scripts that share globals, so they are joined inside functions that pass the scope on,
// run once, by src/services/dsl/drawioShapes.ts, which supplies the few editor names the shapes look up.
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.argv[2];
if (!root) throw new Error('usage: node scripts/vendor-drawio-shapes.mjs <drawio checkout>');
const web = path.join(root, 'src/main/webapp');
const list = (dir) => fs.readdirSync(path.join(web, dir), { recursive: true })
  .filter((name) => name.endsWith('.js')).sort().map((name) => path.join(dir, name));

// The part of draw.io's core the shapes use, in load order; then every shape: core, the editor's, the families.
const files = [
  'mxgraph/src/util/mxConstants.js', 'mxgraph/src/util/mxObjectIdentity.js', 'mxgraph/src/util/mxDictionary.js',
  'mxgraph/src/util/mxPoint.js', 'mxgraph/src/util/mxRectangle.js', 'mxgraph/src/util/mxUtils.js',
  'mxgraph/src/util/mxEventObject.js', 'mxgraph/src/util/mxEventSource.js', 'mxgraph/src/util/mxUrlConverter.js',
  'mxgraph/src/util/mxAbstractCanvas2D.js', 'mxgraph/src/shape/mxShape.js', 'mxgraph/src/shape/mxActor.js',
  'mxgraph/src/shape/mxRectangleShape.js', 'mxgraph/src/shape/mxPolyline.js', 'mxgraph/src/shape/mxCylinder.js',
  'mxgraph/src/shape/mxStencil.js', 'mxgraph/src/shape/mxStencilRegistry.js', 'mxgraph/src/shape/mxMarker.js',
];
for (const file of list('mxgraph/src/shape')) if (!files.includes(file) && !file.endsWith('mxText.js')) files.push(file);
// Where lines meet shapes and how they route: plain functions over boxes, which Shapes.js extends.
files.push('mxgraph/src/view/mxPerimeter.js', 'mxgraph/src/view/mxEdgeStyle.js', 'mxgraph/src/view/mxStyleRegistry.js');
files.push('js/grapheditor/Shapes.js', ...list('shapes'));

const version = fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
const out = path.resolve('src/vendor/drawio');
fs.mkdirSync(out, { recursive: true });
const header = (part) => `/* eslint-disable */
// draw.io ${version} (https://github.com/jgraph/drawio), Copyright JGraph Ltd, Apache License 2.0 (LICENSE beside this file).
// ${part} of its shape code, unchanged, joined by scripts/vendor-drawio-shapes.mjs. Regenerate, never edit.
`;
// Split in three files (each its own download, under the bundle's chunk budget): the core, then the shape families in
// two halves by size. Each part runs in the scope the previous parts handed on and hands on its own top-level names,
// draw.io's globals, found as it writes them: `var`/`function` at the start of a line.
const sections = files.map((file) => ({ file, text: fs.readFileSync(path.join(web, file), 'utf8') }));
const families = sections.filter(({ file }) => file.startsWith('shapes/'));
const half = families.reduce((sum, { text }) => sum + text.length, 0) / 2;
let seen = 0;
const cut = families.findIndex(({ text }) => (seen += text.length) > half);
const parts = [sections.slice(0, sections.length - families.length), families.slice(0, cut), families.slice(cut)];
const hostNames = 'window, document, navigator, mxClient, mxLog, mxEvent, mxCellRenderer, Graph, mxConnectionConstraint, mxGraphView,\n    mxCellState, mxEdgeHandler, mxVertexHandler, Element, Node, GRAPH_IMAGE_PATH, Editor, Math';
let inScope = [];
parts.forEach((part, index) => {
  const body = part.map(({ file, text }) => `// ---- ${file}\n${text}`).join('\n;\n');
  const names = [...new Set([...body.matchAll(/^ ?(?:var|function)\s+([A-Za-z_$][\w$]*)/gm)].map((match) => match[1]))];
  const from = inScope.length ? `,\n    ${inScope.join(', ')}` : '';
  fs.writeFileSync(path.join(out, `shapes${index}.js`), `${header(['The core', 'Shape families, first half', 'Shape families, second half'][index])}export function run(scope) {
  var { ${hostNames}${from} } = scope;
${body}
;
  return { ${names.join(', ')} };
}
`);
  inScope = [...new Set([...inScope, ...names])];
});
fs.rmSync(path.join(out, 'shapes.js'), { force: true });
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));
// Rough.js, which draw.io's sketch look draws with (`sketch=1`), as draw.io ships it; ROUGH-LICENSE is kept by hand.
const rough = fs.readFileSync(path.join(web, 'js/rough/rough.min.js'), 'utf8').trim();
fs.writeFileSync(path.join(out, 'rough.js'), `/* eslint-disable */
// Rough.js 4.6.6 (https://github.com/rough-stuff/rough), Copyright (c) 2019 Preet Shihn, MIT License (ROUGH-LICENSE beside this file).
// The copy draw.io ships (js/rough/rough.min.js), unchanged, by scripts/vendor-drawio-shapes.mjs. Regenerate, never edit.
${rough}
export { rough };
`);
console.log(`draw.io ${version}: ${files.length} files → ${path.join(out, 'shapes{0,1,2}.js')}`);
