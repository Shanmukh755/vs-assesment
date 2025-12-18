import { useState, useEffect } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";

export default function InputNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [inputName, setInputName] = useState(data?.inputName || "input");
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  // Update node data when values change
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id
          ? { ...node, data: { ...node.data, inputName, inputType } }
          : node
      )
    );
  }, [inputName, inputType, id, setNodes]);

  return (
    <BaseNode id={id} title="Input" inputs={[]} outputs={["value"]}>
      <div className="space-y-2">
        <div>
          <label className="text-xs text-slate-400 block mb-1">Name:</label>
          <input
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="input"
            className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm focus:outline-none focus:border-green-500"
          />
        </div>

        <div>
          <label className="text-xs text-slate-400 block mb-1">Type:</label>
          <select
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
            className="w-full bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm focus:outline-none focus:border-green-500"
          >
            <option>Text</option>
            <option>File</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
}
