import { useState, useEffect } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";

export default function OutputNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [outputName, setOutputName] = useState(data?.outputName || "output");
  const [outputType, setOutputType] = useState(data?.outputType || "Text");

  // Update node data when values change
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id
          ? { ...node, data: { ...node.data, outputName, outputType } }
          : node
      )
    );
  }, [outputName, outputType, id, setNodes]);

  return (
    <BaseNode id={id} title="Output" inputs={["value"]} outputs={[]}>
      <div className="space-y-2">
        <div>
          <label className="text-xs text-slate-400 block mb-1">Name:</label>
          <input
            type="text"
            value={outputName}
            onChange={(e) => setOutputName(e.target.value)}
            placeholder="output"
            className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm focus:outline-none focus:border-red-500"
          />
        </div>

        <div>
          <label className="text-xs text-slate-400 block mb-1">Type:</label>
          <select
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
            className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm focus:outline-none focus:border-red-500"
          >
            <option>Text</option>
            <option>Image</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
}
