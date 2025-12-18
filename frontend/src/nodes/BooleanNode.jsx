import { useState, useEffect } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";

export default function BooleanNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [value, setValue] = useState(data?.value || false);

  // Update node data when value changes
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, value } } : node
      )
    );
  }, [value, id, setNodes]);

  return (
    <BaseNode id={id} title="Boolean" inputs={[]} outputs={["value"]}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-300">
          {value ? "True" : "False"}
        </span>
        <button
          onClick={() => setValue(!value)}
          className={`px-4 py-1 rounded text-sm font-medium transition-colors ${
            value
              ? "bg-green-600 hover:bg-green-700"
              : "bg-slate-600 hover:bg-slate-700"
          }`}
        >
          Toggle
        </button>
      </div>
    </BaseNode>
  );
}
