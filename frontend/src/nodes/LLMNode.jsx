import { useState, useEffect } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";

export default function LLMNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [model, setModel] = useState(data?.model || "GPT-4");

  // Update node data when model changes
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, model } } : node
      )
    );
  }, [model, id, setNodes]);

  return (
    <BaseNode
      id={id}
      title="LLM"
      inputs={["prompt", "system"]}
      outputs={["response"]}
    >
      <div className="space-y-2 mt-2">
        <label className="text-xs text-slate-400 block">Model:</label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-purple-500"
        >
          <option>GPT-4</option>
          <option>GPT-3.5</option>
          <option>Claude</option>
          <option>Llama</option>
        </select>
      </div>
    </BaseNode>
  );
}
