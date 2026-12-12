import { Fragment, type ReactNode } from "react";

// Fills {name} placeholders with React nodes, for strings that carry markup:
// richMessage("Visit {store}", { store: <bdi>Copper Kettle</bdi> }).
export function richMessage(template: string, values: Record<string, ReactNode>): ReactNode[] {
  return template.split(/(\{\w+\})/g).map((part, index) => {
    const key = part.match(/^\{(\w+)\}$/)?.[1];
    const node = key && key in values ? values[key] : part;
    return <Fragment key={index}>{node}</Fragment>;
  });
}
