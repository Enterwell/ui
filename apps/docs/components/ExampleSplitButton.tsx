"use client";

import { SplitButton } from "@enterwell/react-ui";
import { useState } from "react";

const options = [
  { key: "1", value: "Option 1" },
  { key: "2", value: "Option 2" },
  { key: "3", value: "Option 3" },
];

export function ExampleSplitButton() {
  const [selected, setSelected] = useState("");
  const [applied, setApplied] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      {/* // @highlight-start */}
      <SplitButton
        options={options}
        onChange={(_, option) => setSelected(option.value)}
        onClick={(_, option) => setApplied(option.value)}
      >
        {selected ? `Apply ${selected}` : "Choose option"}
      </SplitButton>
      {/* // @highlight-end */}
      <span role="status">
        {applied ? `${applied} applied.` : "Use the arrow to select an option."}
      </span>
    </div>
  );
}
