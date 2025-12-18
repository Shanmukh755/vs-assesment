import { useState, useEffect } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";

export default function NumberNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [value, setValue] = useState(data?.value || 0);

  // Update node data when value changes
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, value } } : node
      )
    );
  }, [value, id, setNodes]);

  return (
    <BaseNode id={id} title="Number" inputs={[]} outputs={["value"]}>
      <div className="space-y-2">
        <label className="text-xs text-slate-400 block">Value:</label>
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm focus:outline-none focus:border-yellow-500"
        />
      </div>
    </BaseNode>
  );
}
