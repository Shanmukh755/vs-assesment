// Node type exports
import InputNode from "./InputNode";
import OutputNode from "./OutputNode";
import LLMNode from "./LLMNode";
import TextNode from "./TextNode";
import NumberNode from "./NumberNode";
import BooleanNode from "./BooleanNode";
import DelayNode from "./DelayNode";
import TransformNode from "./TransformNode";
import FilterNode from "./FilterNode";

// Map node types to components
export const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  number: NumberNode,
  boolean: BooleanNode,
  delay: DelayNode,
  transform: TransformNode,
  filter: FilterNode,
};
