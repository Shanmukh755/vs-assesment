import { useState, useEffect } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";

export default function DelayNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [delay, setDelay] = useState(data?.delay || 1000);

  // Update node data when delay changes
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, delay } } : node
      )
    );
  }, [delay, id, setNodes]);

  return (
    <BaseNode id={id} title="Delay" inputs={["input"]} outputs={["output"]}>
      <div className="space-y-2 mt-2">
        <label className="text-xs text-slate-400 block">Delay (ms):</label>
        <input
          type="number"
          value={delay}
          onChange={(e) => setDelay(e.target.value)}
          min="0"
          step="100"
          className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-slate-500"
        />
      </div>
    </BaseNode>
  );
}
