const alertTypes = new Set(['NOTE', 'TIP', 'IMPORTANT', 'WARNING', 'CAUTION']);

function visit(node) {
  if (!Array.isArray(node.children)) return;

  for (const child of node.children) {
    if (child.type === 'blockquote') {
      const firstParagraph = child.children?.[0];
      const firstText = firstParagraph?.children?.find((item) => item.type === 'text');
      const match = firstText?.value.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i);

      if (match) {
        const type = match[1].toUpperCase();
        firstText.value = firstText.value.replace(match[0], '');
        if (!firstText.value && firstParagraph.children.length === 1) child.children.shift();
        child.data = {
          hName: 'aside',
          hProperties: {
            className: ['markdown-alert', `markdown-alert-${type.toLowerCase()}`],
            'data-alert': type,
          },
        };
      }
    }
    visit(child);
  }
}

export default function remarkGithubAlerts() {
  return (tree) => visit(tree);
}
