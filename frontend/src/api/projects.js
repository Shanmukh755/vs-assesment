import axios from "axios";

const API_URL = "http://localhost:8000";

/**
 * Get all projects
 */
export const getProjects = async () => {
  try {
    console.log("🔄 Fetching projects from:", `${API_URL}/projects`);
    const response = await axios.get(`${API_URL}/projects`);
    console.log("✅ Projects fetched:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching projects:", error);
    console.error("Error details:", error.response?.data || error.message);
    throw error;
  }
};

/**
 * Get specific project by name
 */
export const getProject = async (name) => {
  try {
    const response = await axios.get(
      `${API_URL}/projects/${encodeURIComponent(name)}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching project:", error);
    throw error;
  }
};

/**
 * Save new project
 */
export const saveProject = async (name, nodes, edges) => {
  try {
    const response = await axios.post(`${API_URL}/projects`, {
      name,
      nodes,
      edges,
    });
    return response.data;
  } catch (error) {
    console.error("Error saving project:", error);
    throw error;
  }
};

/**
 * Update existing project
 */
export const updateProject = async (name, nodes, edges) => {
  try {
    const response = await axios.put(
      `${API_URL}/projects/${encodeURIComponent(name)}`,
      {
        nodes,
        edges,
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error updating project:", error);
    throw error;
  }
};

/**
 * Delete project
 */
export const deleteProject = async (name) => {
  try {
    const response = await axios.delete(
      `${API_URL}/projects/${encodeURIComponent(name)}`
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting project:", error);
    throw error;
  }
};
