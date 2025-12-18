/**
 * Node Registry - Config-driven node system
 *
 * This is the scalability backbone of the application.
 *
 * Benefits:
 * - Adding new nodes = adding config
 * - No layout code duplication
 * - Single source of truth
 * - Easy to maintain
 *
 * To add a new node:
 * 1. Add config here
 * 2. Create component if custom logic needed
 * 3. That's it!
 */

export const NODE_REGISTRY = {
  input: {
    title: "Input",
    description: "Provides input data to the pipeline",
    inputs: [],
    outputs: ["value"],
    color: "from-green-600 to-emerald-600",
  },

  output: {
    title: "Output",
    description: "Receives output from the pipeline",
    inputs: ["value"],
    outputs: [],
    color: "from-red-600 to-rose-600",
  },

  llm: {
    title: "LLM",
    description: "Large Language Model processing",
    inputs: ["prompt", "system"],
    outputs: ["response"],
    color: "from-purple-600 to-pink-600",
  },

  text: {
    title: "Text",
    description: "Text input with variable support",
    inputs: [], // Dynamic based on variables
    outputs: ["output"],
    color: "from-blue-600 to-cyan-600",
  },

  // New nodes demonstrating scalability
  number: {
    title: "Number",
    description: "Numeric input",
    inputs: [],
    outputs: ["value"],
    color: "from-yellow-600 to-orange-600",
  },

  boolean: {
    title: "Boolean",
    description: "True/False toggle",
    inputs: [],
    outputs: ["value"],
    color: "from-indigo-600 to-blue-600",
  },

  delay: {
    title: "Delay",
    description: "Adds time delay",
    inputs: ["input"],
    outputs: ["output"],
    color: "from-slate-600 to-gray-600",
  },

  transform: {
    title: "Transform",
    description: "Transforms data",
    inputs: ["input"],
    outputs: ["output"],
    color: "from-teal-600 to-cyan-600",
  },

  filter: {
    title: "Filter",
    description: "Filters data based on condition",
    inputs: ["input", "condition"],
    outputs: ["passed", "filtered"],
    color: "from-amber-600 to-yellow-600",
  },
};
