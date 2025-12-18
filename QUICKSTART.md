# 🚀 Quick Start Guide

Get the VectorShift Pipeline Builder running in 5 minutes.

---

## Prerequisites

- **Node.js** 20.14+ (or 22.12+)
- **Python** 3.8+
- **npm** or yarn

Check versions:

```bash
node --version
python --version
npm --version
```

---

## Step 1: Install Backend Dependencies

Open a terminal and run:

```bash
cd backend
pip install -r requirements.txt
```

**Important:** Make sure you see `Successfully installed` messages.

---

## Step 2: Start Backend Server

**Make sure you're still in the `backend` folder!**

In the same terminal:

```bash
python -m uvicorn main:app --reload
```

**Common Error:** If you get `Could not import module "main"`, you're in the wrong folder. Run `cd backend` first.

**Expected output:**

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

✅ Backend is running on **http://localhost:8000**

**Keep this terminal open!**

---

## Step 3: Install Frontend Dependencies

Open a **NEW terminal** (keep backend running) and run:

```bash
cd frontend
npm install
```

This installs all frontend dependencies.

---

## Step 4: Start Frontend Server

In the same terminal:

```bash
npm run dev
```

**Expected output:**

```
VITE v7.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

✅ Frontend is running on **http://localhost:5173**

**Keep this terminal open too!**

---

---

## Step 5: Open the Application

Open your browser and go to: **http://localhost:5173**

You should see the **VectorShift Pipeline Builder** interface.

---

---

## Step 6: Test the Features

### Test 1: Add Nodes

1. Click any "Add Node" button in the toolbar
2. Notice all nodes have consistent styling
3. Try adding different node types

### Test 2: Create a Pipeline

1. Add an **Input** node
2. Add a **Text** node
3. Add an **Output** node
4. Connect them by dragging from output handle (right) to input handle (left)

### Test 3: Variable Detection

1. Add a **Text** node
2. Type: `Hello {{name}}, welcome to {{city}}`
3. Watch as input handles appear automatically for "name" and "city"
4. The node auto-resizes as you type

### Test 4: Save a Project

1. Create a pipeline with a few nodes
2. Click **"Submit Pipeline"** button
3. Enter a project name (e.g., "My First Pipeline")
4. Click **Save**
5. Your project is now saved!

### Test 5: Load a Project

1. Click the **"My Projects"** dropdown
2. Select your saved project
3. The pipeline loads automatically

### Test 6: Update a Project

1. Load a project
2. Make changes (add/remove nodes)
3. Click **"Update Pipeline"** button
4. Changes are saved automatically

### Test 7: DAG Validation

1. Create a simple pipeline: A → B → C
2. Click **"Submit Pipeline"**
3. Alert shows: ✅ Valid DAG

4. Now create a cycle: A → B → A
5. Click **"Submit Pipeline"**
6. Alert shows: ❌ Contains Cycles

---

## Features Overview

### Node Types (9 Total)

- **Input** - Data input with type selection
- **Output** - Data output with type selection
- **LLM** - Language model configuration
- **Text** - Smart text with variable detection
- **Number** - Numeric value input
- **Boolean** - Toggle true/false
- **Delay** - Time delay configuration
- **Transform** - Data transformation
- **Filter** - Conditional filtering

### Project Management

- **Save** - Create new projects
- **Load** - Open existing projects
- **Update** - Modify current project
- **Delete** - Remove projects (hover over project in dropdown)

### Canvas Controls

- **Zoom** - Mouse wheel or controls
- **Pan** - Click and drag canvas
- **Select** - Click nodes/edges
- **Delete** - Select and press Delete key
- **MiniMap** - Bottom-left overview

---

## Troubleshooting

### Backend Issues

**Problem:** `pip install` fails

```bash
# Solution: Upgrade pip
python -m pip install --upgrade pip
pip install -r requirements.txt
```

**Problem:** Port 8000 already in use

```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

**Problem:** Module not found

```bash
# Solution: Reinstall dependencies
cd backend
pip install -r requirements.txt
```

### Frontend Issues

**Problem:** `npm install` fails

```bash
# Solution: Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

**Problem:** Port 5173 already in use

```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

**Problem:** Vite errors

```bash
# Solution: Delete node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Connection Issues

**Problem:** Frontend can't connect to backend

- ✅ Make sure backend is running on port 8000
- ✅ Check browser console (F12) for CORS errors
- ✅ Verify `http://localhost:8000` is accessible
- ✅ Restart both servers

**Problem:** CORS errors

- ✅ Backend has CORS enabled by default
- ✅ Make sure you're accessing from `localhost:5173`
- ✅ Check backend logs for errors

---

## Quick Commands Reference

### Backend

```bash
# Start backend
cd backend
uvicorn main:app --reload

# Install dependencies
pip install -r requirements.txt

# Check Python version
python --version
```

### Frontend

```bash
# Start frontend
cd frontend
npm run dev

# Install dependencies
npm install

# Build for production
npm run build

# Check Node version
node --version
```

### Stop Servers

```bash
# In each terminal
Ctrl + C
```

---

## Next Steps

### Learn More

- Read **README.md** for architecture details
- Explore the code in `frontend/src/`
- Check out the node system in `frontend/src/nodes/`

### Customize

- Add new node types in `nodeRegistry.js`
- Modify styling in `tailwind.config.js`
- Extend API in `backend/main.py`

### Test

- Try creating complex pipelines
- Test with many nodes (10+)
- Experiment with variable detection
- Create multiple projects

---

## Common Use Cases

### Use Case 1: Simple Data Pipeline

```
Input → Text → Output
```

1. Add Input node
2. Add Text node with `{{input}}`
3. Add Output node
4. Connect: Input → Text → Output
5. Save as "Simple Pipeline"

### Use Case 2: LLM Pipeline

```
Input → LLM → Output
```

1. Add Input node
2. Add LLM node
3. Add Output node
4. Connect: Input → LLM → Output
5. Save as "LLM Pipeline"

### Use Case 3: Complex Pipeline

```
Input → Transform → Filter → Output
```

1. Add Input node
2. Add Transform node
3. Add Filter node
4. Add Output node
5. Connect in sequence
6. Save as "Complex Pipeline"

---

## Tips & Tricks

### Keyboard Shortcuts

- **Delete** - Remove selected node/edge
- **Ctrl + Mouse Wheel** - Zoom in/out
- **Space + Drag** - Pan canvas

### Best Practices

- Name your projects descriptively
- Save frequently
- Test pipelines before complex connections
- Use the MiniMap for large pipelines

### Performance

- The app handles 100+ nodes efficiently
- Use zoom controls for large pipelines
- MiniMap helps navigate complex graphs

---

## Getting Help

### Check These First

1. Browser console (F12) for errors
2. Backend terminal for server errors
3. This troubleshooting section

### Still Stuck?

- Review the README.md
- Check that both servers are running
- Verify ports 8000 and 5173 are free
- Try restarting both servers

---

## 🎉 You're Ready!

The application is now fully functional. Explore the features and build amazing pipelines!

**Key Features to Try:**

- ✅ Add and connect nodes
- ✅ Type `{{variables}}` in Text nodes
- ✅ Save and load projects
- ✅ Update existing projects
- ✅ Validate DAG structure
- ✅ Delete unwanted projects

**Have fun building!** 🚀
