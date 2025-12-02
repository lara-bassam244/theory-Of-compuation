import React, { useState } from "react";
import {parseWordsJson,buildDafsa,minimizeDafsa,dafsaToReactFlow,searchInDafsa,} from "../../utils/Dafsa";

import { ReactFlow, Background, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import CustomEdge from "../../components/customEdge/CustomEdge";

import "./Dafsa.css";

const edgeTypes = {
  "custom-edge": CustomEdge,
};

const Dafsa = () => {
  const [inputText, setInputText] = useState("");
  const [flowNodes, setFlowNodes] = useState([]);
  const [flowEdges, setFlowEdges] = useState([]);
  const [minDafsa, setMinDafsa] = useState(null); 
  const [error, setError] = useState("");
  const [testInput, setTestInput] = useState("");
  const [testResult, setTestResult] = useState(null);

  const handleBuildClick = () => {
    try {
      setError("");
      setTestResult(null);
      const parsedWords = parseWordsJson(inputText);
      const built = buildDafsa(parsedWords);
      const minimized = minimizeDafsa(built);
      const { nodes, edges } = dafsaToReactFlow(minimized);

      setMinDafsa(minimized);
      setFlowNodes(nodes);
      setFlowEdges(edges);


      console.log("input words:", parsedWords);
      console.log("raw DAFSA:", built);
      console.log("minimized DAFSA:", minimized);
    } catch (e) {
      console.error(e);
      setError(e.message || "Invalid input.");
      setMinDafsa(null);
      setFlowNodes([]);
      setFlowEdges([]);
      setTestResult(null);
    }
  };

  const handleTestClick = () => {
    if (!minDafsa) {
      setError("Build the DAFSA first before testing a string.");
      return;
    }
    const accepted = searchInDafsa(minDafsa, testInput);
    setTestResult(accepted ? "ACCEPTED" : "REJECTED");
  };

  return (
    <div className="dafsa-container">
      <h1>DAFSA Builder</h1>
      <p className="dafsa-description">
        Enter a JSON array of strings to define your language. Example:
        <code> ["cat", "car", "dog"] </code>
      </p>

    <div className="textarea-container">
      <textarea
        className="dafsa-textarea"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <button className="dafsa-button" onClick={handleBuildClick}>
        Build & Minimize DAFSA
      </button>
      </div>

      {error && <p className="dafsa-error">Error: {error}</p>}

      {flowNodes.length > 0 && (
        <div className="dafsa-section">
          <h2>Minimized DAFSA</h2>
          <div className="dafsa-flow-wrapper">
            <ReactFlow
              nodes={flowNodes}
              edges={flowEdges}
              edgeTypes={edgeTypes}
              colorMode="dark"
              fitView
            >
              <Background />
              <Controls />
            </ReactFlow>
          </div>
        </div>
      )}

      {minDafsa && (
        <div className="dafsa-section">
          <h2>Test String</h2>
          <input
            type="text"
            className="dafsa-test-input"
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
          />
          <button
            className="dafsa-test-button"
            onClick={handleTestClick}
          >
            Test
          </button>

          {testResult && (
            <p
              className={
                "dafsa-test-result " +
                (testResult === "ACCEPTED" ? "accepted" : "rejected")
              }
            >
              {testResult}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Dafsa;
