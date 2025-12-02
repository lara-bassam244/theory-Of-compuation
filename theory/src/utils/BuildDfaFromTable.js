export function buildDfaFromTable(dfaResult, alphabet) {
  const { dfaTable, dfaFinalStates } = dfaResult;

  const states = Object.keys(dfaTable);
  const finalStates = dfaFinalStates;

  const transitions = [];

  states.forEach((state) => {
    alphabet.forEach((symbol) => {
      const to = dfaTable[state][symbol];
      if (to) {
        transitions.push({
          from: state,
          to: to,
          label: symbol
        });
      }
    });
  });

  return {
    states,
    alphabet,
    transitions,
    finalStates
  };
}
