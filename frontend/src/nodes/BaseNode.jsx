import { Handle, Position } from "reactflow";
import { useReactFlow } from "reactflow";

export default function BaseNode({
  id,
  title,
  inputs = [],
  outputs = [],
  children,
  className = "",
}) {
  const { deleteElements } = useReactFlow();

  const handleDelete = () => {
    deleteElements({ nodes: [{ id }] });
  };

  // Calculate top padding based on number of inputs
  const topPadding = inputs.length > 0 ? Math.max(inputs.length * 28, 40) : 0;

  return (
    <div
      className={`bg-slate-800 rounded-lg shadow-xl border border-slate-700 min-w-[220px] relative ${className}`}
    >
      {/* Delete Button */}
      <button
        onClick={handleDelete}
        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center text-xs z-10 shadow-lg transition-colors"
        title="Delete node"
      >
        X
      </button>

      {/* Node Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-t-lg font-semibold text-sm">
        {title}
      </div>

      {/* Input Handles with Labels */}
      {inputs.map((input, index) => (
        <div key={`${id}-input-${input}`}>
          <Handle
            type="target"
            position={Position.Left}
            id={input}
            style={{
              top: `${45 + index * 28}px`,
              background: "#3b82f6",
              width: "12px",
              height: "12px",
              zIndex: 10,
            }}
          />
          <div
            className="absolute left-5 text-xs text-slate-300 pointer-events-none font-medium"
            style={{ top: `${41 + index * 28}px` }}
          >
            {input}
          </div>
        </div>
      ))}

      {/* Node Body */}
      <div
        className="p-4 text-white"
        style={{ paddingTop: topPadding > 0 ? `${topPadding + 8}px` : "16px" }}
      >
        {children}
      </div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`${id}-output-${output}`}
          type="source"
          position={Position.Right}
          id={output}
          style={{
            top: `${45 + index * 28}px`,
            background: "#8b5cf6",
            width: "12px",
            height: "12px",
            zIndex: 10,
          }}
        />
      ))}
    </div>
  );
}
