import {
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
  useReactFlow,
} from '@xyflow/react';
import { useState } from 'react';

export default function CustomEdge({ id, sourceX, sourceY,source, target, targetX, targetY, data }) {
  const { setEdges } = useReactFlow();
const isSelfLoop = source === target;


let edgePath, labelX, labelY;

if (isSelfLoop) {
  const radiusX = 50; 
  const radiusY = 50; 
  edgePath = `M ${sourceX} ${sourceY} A ${radiusX} ${radiusY} 0 1 1 ${targetX} ${targetY - 1}`;
  
  targetX = sourceX - 95;
  targetY = sourceY;
} else {
  [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });
}


  const [editing, setEditing] = useState(false);

  const updateLabel = (value) => {
    setEdges((eds) =>
      eds.map((e) =>
        e.id === id ? { ...e, data: { ...e.data, label: value } } : e
      )
    );
  };

  return (
    <>
          <svg>
        <defs>
          <marker
            id="arrowhead"
            markerWidth="4"
            markerHeight="4"
            refX="4"
            refY="2"
            orient="auto"
          >
            <path d="M 0 0 L 4 2 L 0 4 z" fill="white" />
          </marker>
        </defs>
      </svg>
      <BaseEdge id={id} path={edgePath} markerEnd="url(#arrowhead)" />

      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -100%) translate(${targetX}px,${targetY -10}px)`,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          {editing ? (
            <input
              autoFocus
              defaultValue={data?.label || ""}
              onBlur={(e) => {
                updateLabel(e.target.value);
                setEditing(false);
              }}
              style={{
                width: "40px",
                padding: "2px",
                border: "1px solid #aaa",
                borderRadius: "4px",
              }}
            />
          ) : (
            <button
              onClick={() => setEditing(true)}
              style={{
                background: "white",
                border: "1px solid #aaa",
                borderRadius: "4px",
                height: "25px",
                cursor: "pointer",
              }}
            >
              {data?.label || "+"}
            </button>
          )}
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
