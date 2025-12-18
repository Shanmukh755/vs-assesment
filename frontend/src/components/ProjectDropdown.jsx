import { useState, useEffect, useRef } from "react";
import { FolderOpen, ChevronDown, Check, Trash2, FolderX } from "lucide-react";
import { getProjects, deleteProject } from "../api/projects";

export default function ProjectDropdown({ currentProject, onLoad, onRefresh }) {
  const [projects, setProjects] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    loadProjects();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await getProjects();
      setProjects(data);
    } catch (error) {
      console.error("Failed to load projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (name, e) => {
    e.stopPropagation();

    if (window.confirm(`Delete "${name}"?`)) {
      try {
        await deleteProject(name);
        await loadProjects();
        if (onRefresh) onRefresh();

        // If deleted current project, clear it
        if (currentProject === name && onLoad) {
          onLoad(null);
        }
      } catch (error) {
        alert("Failed to delete project");
      }
    }
  };

  const handleLoadProject = (name) => {
    if (onLoad) {
      onLoad(name);
    }
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 border border-slate-600 transition-colors font-medium"
      >
        <FolderOpen size={18} />
        <span>{currentProject || "My Projects"}</span>
        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-12 left-0 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl min-w-[280px] max-h-[400px] overflow-y-auto z-50">
          {loading ? (
            <div className="p-4 text-slate-400 text-sm text-center">
              Loading...
            </div>
          ) : projects.length === 0 ? (
            <div className="p-6 text-slate-400 text-sm text-center">
              <FolderX size={48} className="mx-auto mb-3 text-slate-600" />
              <div className="font-medium text-slate-300">No projects yet</div>
              <div className="text-xs mt-1">
                Click "Submit Pipeline" to create your first project!
              </div>
            </div>
          ) : (
            <div className="py-2">
              {projects.map((p) => (
                <div
                  key={p.name}
                  onClick={() => handleLoadProject(p.name)}
                  className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-700 cursor-pointer group transition-colors"
                >
                  <div className="flex items-center gap-2 flex-1">
                    {p.name === currentProject && (
                      <Check size={16} className="text-green-400" />
                    )}
                    <span className="text-white text-sm font-medium">
                      {p.name}
                    </span>
                  </div>
                  <button
                    onClick={(e) => handleDelete(p.name, e)}
                    className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity ml-2"
                    title="Delete project"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
