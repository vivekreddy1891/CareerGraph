import { useEffect, useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

const API_URL = "http://localhost:5001/api";

function getNodeStyle(type) {
  const styles = {
    Student: {
      background: "#172033",
      color: "#ffffff",
      border: "2px solid #172033",
    },
    Skill: {
      background: "#eaf8f1",
      color: "#147a4d",
      border: "2px solid #8bd5b2",
    },
    Technology: {
      background: "#edf2ff",
      color: "#3155c6",
      border: "2px solid #a8baf5",
    },
    Job: {
      background: "#fff3d8",
      color: "#966300",
      border: "2px solid #e6c26d",
    },
    Company: {
      background: "#f3ecff",
      color: "#7040b5",
      border: "2px solid #c9a9f0",
    },
    Industry: {
      background: "#f1f3f6",
      color: "#586273",
      border: "2px solid #cbd0d8",
    },
  };

  return (
    styles[type] || {
      background: "#ffffff",
      color: "#172033",
      border: "1px solid #dce1e9",
    }
  );
}

function CareerGraph() {
  const [graph, setGraph] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadGraph = async () => {
      try {
        const response = await fetch(`${API_URL}/graph`);

        if (!response.ok) {
          throw new Error("Failed to load career graph.");
        }

        const data = await response.json();
        setGraph(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadGraph();
  }, []);

  const { nodes, edges } = useMemo(() => {
    const nodeMap = new Map();

    graph.forEach((item) => {
      if (!nodeMap.has(item.sourceId)) {
        nodeMap.set(item.sourceId, {
          id: item.sourceId,
          type: "default",
          data: {
            label: (
              <div>
                <strong>{item.source}</strong>
                <small>{item.sourceType}</small>
              </div>
            ),
          },
          position: {
            x: 0,
            y: 0,
          },
          style: {
            ...getNodeStyle(item.sourceType),
            borderRadius: "12px",
            padding: "10px 14px",
            minWidth: "130px",
            textAlign: "center",
            fontSize: "12px",
            boxShadow: "0 4px 12px rgba(20, 30, 50, 0.08)",
          },
        });
      }

      if (!nodeMap.has(item.targetId)) {
        nodeMap.set(item.targetId, {
          id: item.targetId,
          type: "default",
          data: {
            label: (
              <div>
                <strong>{item.target}</strong>
                <small>{item.targetType}</small>
              </div>
            ),
          },
          position: {
            x: 0,
            y: 0,
          },
          style: {
            ...getNodeStyle(item.targetType),
            borderRadius: "12px",
            padding: "10px 14px",
            minWidth: "130px",
            textAlign: "center",
            fontSize: "12px",
            boxShadow: "0 4px 12px rgba(20, 30, 50, 0.08)",
          },
        });
      }
    });

    const nodeArray = Array.from(nodeMap.values());

    // Arrange nodes in columns based on their type
    const columns = {
      Student: 0,
      Skill: 260,
      Technology: 520,
      Job: 780,
      Company: 1040,
      Industry: 1300,
    };

    const counters = {};

    nodeArray.forEach((node) => {
      const type = graph.find(
        (item) =>
          item.sourceId === node.id || item.targetId === node.id
      );

      const nodeType =
        type?.sourceId === node.id ? type.sourceType : type?.targetType;

      counters[nodeType] = (counters[nodeType] || 0) + 1;

      node.position = {
        x: columns[nodeType] ?? 0,
        y: counters[nodeType] * 100,
      };
    });

    const edgeArray = graph.map((item, index) => ({
      id: `edge-${index}`,
      source: item.sourceId,
      target: item.targetId,
      label: item.relationship,
      markerEnd: {
        type: MarkerType.ArrowClosed,
      },
      style: {
        stroke: "#aeb6c3",
        strokeWidth: 1.5,
      },
      labelStyle: {
        fontSize: 9,
        fill: "#697386",
      },
      labelBgStyle: {
        fill: "#ffffff",
      },
    }));

    return {
      nodes: nodeArray,
      edges: edgeArray,
    };
  }, [graph]);

  if (loading) {
    return (
      <div className="graph-message">
        Loading CareerGraph...
      </div>
    );
  }

  if (error) {
    return (
      <div className="graph-message graph-error">
        {error}
      </div>
    );
  }

  return (
    <div className="graph-wrapper">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        minZoom={0.2}
        maxZoom={1.5}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

export default CareerGraph;