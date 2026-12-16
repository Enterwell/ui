"use client";

import NoSsr from "@mui/material/NoSsr";
import { CodeXml, Eye } from "lucide-react";
import { type ComponentType, type ReactNode, useState } from "react";

type ComponentWithSourceProps = {
  component: ComponentType;
  centered?: boolean;
  children: ReactNode;
};

export function ComponentWithSource({
  children,
  component: Component,
  centered,
}: ComponentWithSourceProps) {
  const [source, setSource] = useState(false);
  return (
    <div className="example" data-pagefind-ignore>
      <fieldset aria-label="Example view" className="example-switch">
        <button type="button" aria-pressed={!source} onClick={() => setSource(false)}>
          <Eye size={16} /> Preview
        </button>
        <button type="button" aria-pressed={source} onClick={() => setSource(true)}>
          <CodeXml size={16} /> Code
        </button>
      </fieldset>
      <div hidden={source} className={centered ? "preview centered" : "preview"}>
        <NoSsr>
          <Component />
        </NoSsr>
      </div>
      {source && children}
    </div>
  );
}
