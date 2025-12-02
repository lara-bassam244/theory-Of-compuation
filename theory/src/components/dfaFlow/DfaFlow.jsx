import { applyNodeChanges, Background, Controls, ReactFlow } from "@xyflow/react";
import CustomEdge from "../customEdge/CustomEdge";
import { useCallback } from "react";

const edgeTypes = {
  'custom-edge': CustomEdge,
};

export const DfaFlow = ({ dfaNodes,setDfaNodes, dfaEdges }) => {

  const onNodesChange = useCallback(
    (changes) => setDfaNodes((nds) => applyNodeChanges(changes, nds)),
    [setDfaNodes]
  );

  return (
    <ReactFlow onNodesChange={onNodesChange} nodes={dfaNodes} edges={dfaEdges} edgeTypes={edgeTypes} fitView colorMode="dark">
      <Background />
      <Controls />
    </ReactFlow>
  );
};