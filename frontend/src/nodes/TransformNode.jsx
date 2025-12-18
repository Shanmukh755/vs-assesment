import { useState, useEffect } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";

export default function TransformNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [operation, setOperation] = useState(data?.operation || "uppercase");

  // Update node data when operation changes
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, operation } } : node
      )
    );
  }, [operation, id, setNodes]);

  return (
    <BaseNode id={id} title="Transform" inputs={["input"]} outputs={["output"]}>
      <div className="space-y-2 mt-2">
        <label className="text-xs text-slate-400 block">Operation:</label>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-teal-500"
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="reverse">Reverse</option>
        </select>
      </div>
    </BaseNode>
  );
}
