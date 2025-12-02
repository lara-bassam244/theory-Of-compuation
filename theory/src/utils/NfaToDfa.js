export function nfaToDfa(nfaTable, alphabet, nfaFinalStates, lastStateId) {
  const dfaTable = {};
  const queue = [];

  const start = ["q1"].sort().join(",");
  queue.push(start);
  dfaTable[start] = {};

  const getDeadStateName = () => {
    return `q${++lastStateId}`;
  }

  while (queue.length > 0) {
    const current = queue.shift();
    const splitStates = current.split(",");

    dfaTable[current] = dfaTable[current] || {};

    alphabet.forEach(symbol => {
      let reachable = new Set();

splitStates.forEach(s => {
  let dest = nfaTable[s]?.[symbol];
  if (!Array.isArray(dest)) {
    if (dest === "-" || !dest) {
      dest = [];
    } else {
      dest = [dest];
    }
  }
  dest.forEach(state => reachable.add(state));
});

      let newState;
      if (reachable.size === 0) {
        // Need a dead state
        newState = getDeadStateName();
        if (!dfaTable[newState]) {
          dfaTable[newState] = {};
          alphabet.forEach(sym => {
            dfaTable[newState][sym] = newState; 
          });
        }
      } else {
        newState = Array.from(reachable).sort().join(",");
      }

      dfaTable[current][symbol] = newState;

      if (!dfaTable[newState]) {
        queue.push(newState);
      }
    });
  }

  // Compute DFA final states: any DFA state containing an NFA final state
  const dfaFinalStates = Object.keys(dfaTable).filter(state =>
    state.split(",").some(s => nfaFinalStates.includes(s))
  );

  return { dfaTable, dfaFinalStates };
}
