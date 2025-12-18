import { useState, useCallback } from "react";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";
import { Plus, Loader2 } from "lucide-react";

import { nodeTypes } from "./nodes";
import { NODE_REGISTRY } from "./nodes/nodeRegistry";
import ProjectDropdown from "./components/ProjectDropdown";
import SaveDialog from "./components/SaveDialog";
import { getProject, saveProject, updateProject } from "./api/projects";

const initialNodes = [];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [nodeId, setNodeId] = useState(1);
  const [edgeType, setEdgeType] = useState("default");
  const [currentProject, setCurrentProject] = useState(null);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [dropdownKey, setDropdownKey] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: edgeType,
            animated: true,
            markerEnd: {
              type: MarkerType.ArrowClosed,
            },
          },
          eds
        )
      ),
    [setEdges, edgeType]
  );

  // Add new node
  const addNode = (type) => {
    const newNode = {
      id: `${nodeId}`,
      type,
      data: { label: `${type} node` },
      position: {
        x: Math.random() * 400 + 100,
        y: Math.random() * 400 + 100,
      },
    };
    setNodes((nds) => [...nds, newNode]);
    setNodeId((id) => id + 1);
  };

  // Load project
  const handleLoadProject = async (name) => {
    if (!name) {
      // Clear canvas
      setNodes([]);
      setEdges([]);
      setCurrentProject(null);
      setNodeId(1);
      return;
    }

    try {
      const data = await getProject(name);
      setNodes(data.nodes || []);
      setEdges(data.edges || []);
      setCurrentProject(name);

      // Update nodeId to be higher than existing nodes
      const maxId = Math.max(0, ...data.nodes.map((n) => parseInt(n.id) || 0));
      setNodeId(maxId + 1);
    } catch (error) {
      alert("Failed to load project");
      console.error(error);
    }
  };

  // Save project
  const handleSave = async (name) => {
    setIsSaving(true);
    try {
      if (currentProject === name) {
        // Update existing project
        await updateProject(name, nodes, edges);
        alert("Project updated successfully!");
      } else {
        // Try to save as new
        try {
          await saveProject(name, nodes, edges);
          setCurrentProject(name);
          alert("Project saved successfully!");
        } catch (error) {
          if (error.response?.status === 400) {
            // Project exists, ask to update
            if (
              window.confirm(`Project "${name}" already exists. Update it?`)
            ) {
              await updateProject(name, nodes, edges);
              setCurrentProject(name);
              alert("Project updated successfully!");
            }
          } else {
            throw error;
          }
        }
      }

      // Refresh dropdown
      setDropdownKey((prev) => prev + 1);
      setShowSaveDialog(false);
    } catch (error) {
      alert("Failed to save project");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  // Quick update for existing project
  const handleQuickUpdate = async () => {
    if (!currentProject) return;

    setIsSaving(true);
    try {
      await updateProject(currentProject, nodes, edges);
      alert("Project updated successfully!");
      setDropdownKey((prev) => prev + 1);
    } catch (error) {
      alert("Failed to update project");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  // New project
  const handleNew = () => {
    if (nodes.length > 0 || edges.length > 0) {
      if (
        window.confirm("Clear current canvas? Unsaved changes will be lost.")
      ) {
        setNodes([]);
        setEdges([]);
        setCurrentProject(null);
        setNodeId(1);
      }
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              VectorShift Pipeline Builder
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Build and validate your data pipelines
            </p>
          </div>

          <div className="flex gap-3 items-center">
            <ProjectDropdown
              key={dropdownKey}
              currentProject={currentProject}
              onLoad={handleLoadProject}
              onRefresh={() => setDropdownKey((prev) => prev + 1)}
            />
            {currentProject ? (
              <button
                onClick={handleQuickUpdate}
                disabled={isSaving}
                className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Pipeline"
                )}
              </button>
            ) : (
              <button
                onClick={() => setShowSaveDialog(true)}
                disabled={isSaving}
                className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Submit Pipeline"
                )}
              </button>
            )}
            <button
              onClick={handleNew}
              className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors border border-slate-600 flex items-center gap-2"
            >
              <Plus size={18} />
              New
            </button>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-900 border-b border-slate-700 px-6 py-3">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Add Node Section */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-400">Add Node:</span>
            {Object.keys(NODE_REGISTRY).map((type) => (
              <button
                key={type}
                onClick={() => addNode(type)}
                className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors border border-slate-600"
              >
                {NODE_REGISTRY[type].title}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-slate-700"></div>

          {/* Edge Type Section */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-400">Connection Style:</span>
            <select
              value={edgeType}
              onChange={(e) => setEdgeType(e.target.value)}
              className="bg-slate-800 text-white border border-slate-600 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="default">Curved</option>
              <option value="straight">Straight</option>
              <option value="step">Step</option>
              <option value="smoothstep">Smooth Step</option>
            </select>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Controls />
          <MiniMap nodeColor={() => "#1e293b"} className="bg-slate-800" />
          <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        </ReactFlow>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 border-t border-slate-700 px-6 py-2 text-center">
        <p className="text-xs text-slate-500">
          {currentProject && (
            <span className="text-blue-400 font-medium">
              {currentProject} |{" "}
            </span>
          )}
          Nodes: {nodes.length} | Edges: {edges.length}
        </p>
      </div>

      {/* Save Dialog */}
      <SaveDialog
        isOpen={showSaveDialog}
        onClose={() => setShowSaveDialog(false)}
        onSave={handleSave}
        currentName={currentProject}
        isSaving={isSaving}
      />
    </div>
  );
}

export default App;
