export function buildNfaTable(nfa) {
  const { states, alphabet, transitions } = nfa;

  const table = {};

  states.forEach((state) => {
    table[state] = {};
    alphabet.forEach((symbol) => {
      table[state][symbol] = new Set();
    });
  });

  transitions.forEach(({ from, to, label }) => {
    const labels = label.split(",").map((s) => s.trim());

    labels.forEach((symbol) => {
      if (table[from] && table[from][symbol]) {
        table[from][symbol].add(to);
      }
    });
  });

  const finalTable = {};

  Object.keys(table).forEach((state) => {
    finalTable[state] = {};

    alphabet.forEach((symbol) => {
      const set = table[state][symbol];
      finalTable[state][symbol] = set.size > 0 
        ? Array.from(set)
        : "-";
    });
  });

  return finalTable;
}
