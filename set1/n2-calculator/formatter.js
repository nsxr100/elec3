// Full name: Adam [ADD YOUR FULL NAME]
// IV-BSIT C | N2 | 2026-11-22
function format(operation, a, b, answer) {
  const symbols = { add: '+', subtract: '-', multiply: '*', divide: '/' };
  if (operation === 'average') return `Average of ${a} and ${b} = ${answer}`;
  return `${a} ${symbols[operation]} ${b} = ${answer}`;
}
module.exports = { format };
