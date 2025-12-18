import { useState, useEffect } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";

export default function FilterNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [condition, setCondition] = useState(data?.condition || "contains");

  // Update node data when condition changes
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, condition } } : node
      )
    );
  }, [condition, id, setNodes]);

  return (
    <BaseNode
      id={id}
      title="Filter"
      inputs={["input", "condition"]}
      outputs={["passed", "filtered"]}
    >
      <div className="space-y-2 mt-2">
        <label className="text-xs text-slate-400 block">Condition:</label>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-amber-500"
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts With</option>
          <option value="endsWith">Ends With</option>
        </select>
      </div>
    </BaseNode>
  );
}
