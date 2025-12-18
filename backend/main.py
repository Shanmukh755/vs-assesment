from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
from sqlalchemy.orm import Session
from datetime import datetime

from database import get_db, Project

app = FastAPI()

# Enable CORS - Allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],  # Allow all headers
    expose_headers=["*"],  # Expose all headers
)

# Pydantic models
class Pipeline(BaseModel):
    nodes: List[Dict]
    edges: List[Dict]

class ProjectCreate(BaseModel):
    name: str
    nodes: List[Dict]
    edges: List[Dict]

class ProjectUpdate(BaseModel):
    nodes: List[Dict]
    edges: List[Dict]

@app.get("/")
def read_root():
    return {"message": "VectorShift Backend API", "status": "running"}

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "cors": "enabled"}

@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    nodes = pipeline.nodes
    edges = pipeline.edges
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Build adjacency list for DAG validation
    graph = {node["id"]: [] for node in nodes}
    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")
        if source in graph:
            graph[source].append(target)
    
    # Check if graph is a DAG (no cycles)
    visited = set()
    rec_stack = set()
    
    def has_cycle(node_id):
        if node_id in rec_stack:
            return True
        if node_id in visited:
            return False
        
        visited.add(node_id)
        rec_stack.add(node_id)
        
        for neighbor in graph.get(node_id, []):
            if has_cycle(neighbor):
                return True
        
        rec_stack.remove(node_id)
        return False
    
    is_dag = not any(has_cycle(node_id) for node_id in graph)
    
    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }


# Project Management Endpoints

@app.get("/projects")
def get_projects(db: Session = Depends(get_db)):
    """Get all projects"""
    projects = db.query(Project).all()
    return [{"name": p.name, "updated_at": p.updated_at.isoformat()} for p in projects]

@app.get("/projects/{name}")
def get_project(name: str, db: Session = Depends(get_db)):
    """Get specific project by name"""
    project = db.query(Project).filter(Project.name == name).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return {
        "name": project.name,
        "nodes": project.nodes,
        "edges": project.edges,
        "updated_at": project.updated_at.isoformat()
    }

@app.post("/projects")
def save_project(project_data: ProjectCreate, db: Session = Depends(get_db)):
    """Save new project"""
    # Check if project with same name exists
    existing = db.query(Project).filter(Project.name == project_data.name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Project already exists")
    
    # Create new project
    new_project = Project(
        name=project_data.name,
        nodes=project_data.nodes,
        edges=project_data.edges,
        updated_at=datetime.utcnow()
    )
    
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    
    return {"message": "Project saved successfully", "name": new_project.name}

@app.put("/projects/{name}")
def update_project(name: str, project_data: ProjectUpdate, db: Session = Depends(get_db)):
    """Update existing project"""
    project = db.query(Project).filter(Project.name == name).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # Update project
    project.nodes = project_data.nodes
    project.edges = project_data.edges
    project.updated_at = datetime.utcnow()
    
    db.commit()
    
    return {"message": "Project updated successfully", "name": project.name}

@app.delete("/projects/{name}")
def delete_project(name: str, db: Session = Depends(get_db)):
    """Delete project"""
    project = db.query(Project).filter(Project.name == name).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    db.delete(project)
    db.commit()
    
    return {"message": "Project deleted successfully"}
