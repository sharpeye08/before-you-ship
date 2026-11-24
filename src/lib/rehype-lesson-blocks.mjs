// Adds classes to lesson building blocks so they can be styled:
// - blockquotes starting with "Before you start", "In short:" or "Go deeper:" become callouts
// - tables get a scrollable wrapper for small screens
// - links to other sites open in a new tab
// - the References section folds into a closed <details>

const CALLOUTS = [
  ['before you start', 'callout callout-start'],
  ['in short', 'callout callout-short'],
  ['go deeper', 'callout callout-deeper'],
];

function textOf(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}

function firstElement(node) {
  return (node.children || []).find((c) => c.type === 'element');
}

function addClass(node, cls) {
  node.properties = node.properties || {};
  const existing = node.properties.className || [];
  node.properties.className = [...(Array.isArray(existing) ? existing : [existing]), ...cls.split(' ')];
}

function walk(node) {
  if (!node.children) return;
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type !== 'element') continue;

    if (child.tagName === 'blockquote') {
      const p = firstElement(child);
      const lead = p ? textOf(firstElement(p) || p).trim().toLowerCase() : '';
      const match = CALLOUTS.find(([start]) => lead.startsWith(start));
      addClass(child, match ? match[1] : 'callout callout-plain');
    }

    if (child.tagName === 'table') {
      node.children[i] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'] },
        children: [child],
      };
      continue;
    }

    if (child.tagName === 'a') {
      const href = String(child.properties?.href || '');
      if (/^https?:\/\//.test(href)) {
        child.properties.target = '_blank';
        child.properties.rel = 'noopener noreferrer';
      }
    }

    walk(child);
  }
}

// The References section (always last) folds into a closed <details>, so the quiz after the lesson
// is not buried under a long list of links.
function foldReferences(tree) {
  const kids = tree.children || [];
  const i = kids.findIndex((n) => n.type === 'element' && n.tagName === 'h2' && textOf(n).trim() === 'References');
  if (i < 0) return;
  const rest = kids.slice(i + 1);
  const links = rest.reduce((n, node) => n + JSON.stringify(node).split('"tagName":"a"').length - 1, 0);
  const details = {
    type: 'element',
    tagName: 'details',
    properties: { className: ['references'] },
    children: [
      { type: 'element', tagName: 'summary', properties: {}, children: [{ type: 'text', value: `References (${links})` }] },
      ...rest,
    ],
  };
  tree.children = [...kids.slice(0, i), details];
}

export default function rehypeLessonBlocks() {
  return (tree) => {
    walk(tree);
    foldReferences(tree);
  };
}
