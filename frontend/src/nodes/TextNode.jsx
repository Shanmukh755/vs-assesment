import { useState, useEffect, useRef } from "react";
import { useReactFlow } from "reactflow";
import BaseNode from "./BaseNode";
import { extractVariables } from "../utils/extractVariables";

export default function TextNode({ id, data }) {
  const { setNodes } = useReactFlow();
  const [text, setText] = useState(data?.text || "");
  const textareaRef = useRef(null);

  // Extract variables from text (reactive)
  const variables = extractVariables(text);

  // Update node data when text changes
  useEffect(() => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, text } } : node
      )
    );
  }, [text, id, setNodes]);

  // Auto-resize textarea based on content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [text]);

  return (
    <BaseNode id={id} title="Text" inputs={variables} outputs={["output"]}>
      <div className="space-y-2">
        <label className="text-xs text-slate-400">
          Text (use {"{{"} variable {"}}"}):
        </label>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text with {{variables}}"
          className="w-full bg-slate-900 text-white border border-slate-600 rounded px-3 py-2 text-sm resize-none focus:outline-none focus:border-blue-500 min-h-[60px]"
          rows={3}
        />

        {variables.length > 0 && (
          <div className="text-xs text-slate-400">
            <span className="font-semibold">Variables detected:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {variables.map((v) => (
                <span key={v} className="bg-blue-900/50 px-2 py-0.5 rounded">
                  {v}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </BaseNode>
  );
}
