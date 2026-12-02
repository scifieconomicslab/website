const { load } = require('../plugins/vault');

// The front-page flowchart reads its nodes from method/flowchart.md (front matter `steps`).
// One entry per node: step number, on-chart label, the steps it leads to, one edge label
// per next step, and the node colour.
module.exports = () => {
  const note = load().notes.find(n => n.rel === 'method/flowchart.md');
  if (!note) {
    console.warn('[method] method/flowchart.md is missing; the flowchart will be empty.');
    return [];
  }
  return [].concat(note.data.steps || [])
    .filter(s => s && s.step)
    .map(s => ({
      step: s.step,
      label: s.label || ('Step ' + s.step),
      next: [].concat(s.next || []),
      edge: [].concat(s.edge || [])
    }))
    .sort((a, b) => a.step - b.step);
};
