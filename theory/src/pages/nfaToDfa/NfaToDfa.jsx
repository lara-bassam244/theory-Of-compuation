import React, { useRef } from 'react'
import { useState, useCallback } from 'react';
import { ReactFlow, Background, Controls, applyEdgeChanges, applyNodeChanges, addEdge, ReactFlowProvider, useReactFlow } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './NfaToDfa.css'
import CustomEdge from '../../components/customEdge/CustomEdge';
import { buildNfaTable } from '../../utils/BuildNfaTable';
import { nfaToDfa } from '../../utils/NfaToDfa';
import { buildDfaFromTable } from '../../utils/BuildDfaFromTable';
import { DfaFlow } from '../../components/dfaFlow/DfaFlow';

const edgeTypes = {
  'custom-edge': CustomEdge,
};

const NfaToDfa = () => {
  const reactFlowInstance = useReactFlow();
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const [dfaNodes, setDfaNodes] = useState([]);
  const [dfaEdges, setDfaEdges] = useState([]);

  const [testInput, setTestInput] = useState("");
  const [result, setResult] = useState(null);
  const dfaJSONRef = useRef(null);


  let nodeId = 0;

  const onNodesChange = useCallback(
  (changes) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
  [],
);
const onEdgesChange = useCallback(
  (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
  [],
);

const toggleFinal = useCallback((id) => {
  setNodes(nodes => 
    nodes.map(n =>
      n.id === id
        ? {
            ...n,
            data: {
              ...n.data,
              final: !n.data.final,
            },
            style: {
              ...n.style,
              border: n.data.final ? "2px solid white" : "2px solid yellow",
            }
          }
        : n
    )
  );
}, []);


  const onConnect = useCallback(
    (connection) => {
      const edge = { ...connection, type: 'custom-edge' };
      setEdges((eds) => addEdge(edge, eds));
    },
    [setEdges],
  );

    const onClick = useCallback(() => {
    const id = `${++nodeId}`;
    const newNode = {
      id,
      position: {
        x: Math.random() * 150,
        y: Math.random() * 150,
      },
      data: {
          label: (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "6px" }}>
      {`q${id}`}
      <button
        onClick={(e) => {
          e.preventDefault(); 
          toggleFinal(id);
        }}
        style={{
          background: "transparent",
          border: "none",
          color: "yellow",
          cursor: "pointer",
        }}
      >
        ★
      </button>
    </div>
  ),
        final: false,
      },
      style: {
        border: '2px solid white'
      }
    };
    reactFlowInstance.addNodes(newNode);
  }, []);

  

const handleExport = useCallback(() => {
  const states = nodes.map((n) => `q${n.id}`);


  const allLabels = edges
    .map((e) => e.data?.label || '')
    .flatMap((label) => label.split(',').map((s) => s.trim()))
    .filter(Boolean);

  const alphabet = Array.from(new Set(allLabels));

  const transitions = edges.map((e) => ({
    from: `q${e.source}`,
    to: `q${e.target}`,
    label: e.data?.label || '',
  }));

  const finalStates = nodes
  .filter((n) => n.data.final)
  .map((n) => `q${n.id}`);

  const lastStateId = nodes[nodes.length - 1].id;

  const nfaJSON = { states, alphabet, transitions, finalStates };
  console.log(JSON.stringify(nfaJSON, null, 2));
  const nfaTable = buildNfaTable(nfaJSON);
  console.log(nfaTable);
  const dfaResult = nfaToDfa(nfaTable, alphabet, finalStates, lastStateId);
  console.log(dfaResult);
  const dfaJSON = buildDfaFromTable(dfaResult, alphabet);
console.log("DFA JSON:", JSON.stringify(dfaJSON, null, 2));

dfaJSONRef.current = dfaJSON;

const generatedDFANodes = dfaJSON.states.map((s, index) => ({
  id: s,
  position: { x: index * 150, y: 0 },
  data: { 
    label: s,
    final: dfaJSON.finalStates.includes(s)
  },
  style: {
    border: dfaJSON.finalStates.includes(s)
      ? "2px solid yellow"
      : "2px solid white",
  }
}));

const generatedDFAEdges = dfaJSON.transitions.map((t, i) => ({
  id: `e${i}`,
  source: t.from,
  target: t.to,
  type: "custom-edge",
  data: { label: t.label },
}));

setDfaNodes(generatedDFANodes);
setDfaEdges(generatedDFAEdges);
}, [nodes, edges]);


function simulateDFA(dfaJSON, input) {
  const startState = dfaJSON.states[0];
  const finalStates = new Set(dfaJSON.finalStates);

  const transitionMap = {};
  dfaJSON.transitions.forEach(t => {
    if (!transitionMap[t.from]) transitionMap[t.from] = {};
    transitionMap[t.from][t.label] = t.to;
  });

  let current = startState;

  for (const symbol of input) {
    const next = transitionMap[current]?.[symbol];
    if (!next) return false;
    current = next;
  }

  return finalStates.has(current);
}


  return (
    <div className='container'>
     <h1>NFA to DFA</h1>
    <button onClick={onClick} className="btn-add">
        add node
      </button>
     <div className='reactFlowContainer'>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        edgeTypes={edgeTypes}
        colorMode='dark'
        fitView>
        <Background />
        <Controls />
      </ReactFlow>
     </div>
        <button onClick={handleExport}>Export NFA</button>

        <h2>DFA Result</h2>
<div className="reactFlowContainerTwo">
        <ReactFlowProvider>
          <DfaFlow   setDfaNodes={setDfaNodes}  dfaNodes={dfaNodes} dfaEdges={dfaEdges}/>
        </ReactFlowProvider>
      </div>

    <br />

<input
  type="text"
  value={testInput}
  onChange={(e) => setTestInput(e.target.value)}
/>

<button
  onClick={() => {
    const accepted = simulateDFA(dfaJSONRef.current, testInput);
    setResult(accepted ? "ACCEPTED" : "REJECTED");
  }}
>
  Test String
</button>

{result && (
  <p style={{ color: result === "ACCEPTED" ? "lightgreen" : "red" }}>
    {result}
  </p>
)}


    </div>
  )
}



export default function () {
  return (
    <ReactFlowProvider>
      <NfaToDfa />
    </ReactFlowProvider>
  );
}