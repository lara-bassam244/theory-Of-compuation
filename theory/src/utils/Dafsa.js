export function parseWordsJson(jsonText) {
  const data = JSON.parse(jsonText);

  if (!Array.isArray(data)) {
    throw new Error("Input JSON must be an array of strings");
  }

  return data.map((w) => String(w));
}

export function buildDafsa(words) {
  const sorted = [...words].sort();

  let nextId = 1;
  const states = {
    0: { id: 0, isFinal: false, transitions: {} },
  };

  for (const word of sorted) {
    let current = 0;

    for (const symbol of word) {
      const state = states[current];

      if (!state.transitions[symbol]) {
        const newId = nextId++;
        states[newId] = {
          id: newId,
          isFinal: false,
          transitions: {},
        };
        state.transitions[symbol] = newId;
      }

      current = state.transitions[symbol];
    }

    states[current].isFinal = true;
  }

  return { startState: 0, states };
}
export function minimizeDafsa(dafsa) {
  const states = dafsa.states;
  const height = {};

  function getHeight(id) {
    if (height[id] !== undefined) return height[id];

    const state = states[id];
    if (!state) return -1;

    let best = state.isFinal ? 0 : -1;

    for (const next of Object.values(state.transitions)) {
      const hChild = getHeight(next);
      if (hChild >= 0) {
        const candidate = hChild + 1;
        if (candidate > best) best = candidate;
      }
    }

    height[id] = best;
    return best;
  }

  Object.keys(states).forEach((id) => getHeight(Number(id)));
  const groups = {};

  for (const idStr of Object.keys(states)) {
    const id = Number(idStr);
    const h = height[id];
    if (h < 0) continue;

    if (!groups[h]) groups[h] = [];
    groups[h].push(id);
  }

  const orderedHeights = Object.keys(groups)
    .map(Number)
    .sort((a, b) => a - b);

  const merged = {};
  Object.keys(states).forEach((id) => (merged[id] = Number(id)));

  orderedHeights.forEach((h) => {
    const ids = groups[h];
    const seen = {};

    ids.forEach((id) => {
      const st = states[id];

      const normalized = {};
      for (const [sym, to] of Object.entries(st.transitions)) {
        normalized[sym] = merged[to];
      }

      const signature = st.isFinal + "-" + JSON.stringify(normalized);

      if (seen[signature] !== undefined) {
        merged[id] = seen[signature];
      } else {
        seen[signature] = id;
        merged[id] = id;
      }
    });
  });

  const startRep = merged[dafsa.startState];

  const oldToNew = {};
  const newStates = {};
  let nextNewId = 0;

  const queue = [startRep];
  oldToNew[startRep] = 0;

  while (queue.length > 0) {
    const oldId = queue.shift();
    const newId = oldToNew[oldId];

    const oldState = states[oldId];
    const transitions = {};

    for (const [sym, targetOld] of Object.entries(oldState.transitions)) {
      const tRep = merged[targetOld];

      if (oldToNew[tRep] === undefined) {
        oldToNew[tRep] = ++nextNewId;
        queue.push(tRep);
      }

      transitions[sym] = oldToNew[tRep];
    }

    newStates[newId] = {
      id: newId,
      isFinal: oldState.isFinal,
      transitions,
    };
  }

  return {
    startState: 0,
    states: newStates,
  };
}

export function searchInDafsa(dafsa, word) {
  let current = dafsa.startState;

  for (const symbol of word) {
    const st = dafsa.states[current];
    if (!st.transitions[symbol]) return false;
    current = st.transitions[symbol];
  }

  return dafsa.states[current]?.isFinal || false;
}


export function dafsaToReactFlow(dafsa) {
  const nodes = [];
  const edges = [];
  const states = dafsa.states;

  const ids = Object.keys(states)
    .map(Number)
    .sort((a, b) => a - b);

  ids.forEach((id, i) => {
    const st = states[id];
    nodes.push({
      id: `q${id}`,
      position: { x: i * 150, y: 0 },
      data: { label: `q${id}`, final: st.isFinal },
      style: {
        border: st.isFinal ? "2px solid yellow" : "2px solid white",
      },
    });
  });

  let e = 0;
  ids.forEach((id) => {
    const st = states[id];
    for (const [sym, to] of Object.entries(st.transitions)) {
      edges.push({
        id: `e${e++}`,
        source: `q${id}`,
        target: `q${to}`,
        type: "custom-edge",
        data: { label: sym },
      });
    }
  });

  return { nodes, edges };
}
