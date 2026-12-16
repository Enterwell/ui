"use client";

import { DropdownButton } from "@enterwell/react-ui";
import { Save } from "@mui/icons-material";
import { useState } from "react";

const formats = [
  { label: "PDF", value: "PDF" },
  { label: "CSV", value: "CSV" },
];

export function ExampleDropdownButton() {
  const [format, setFormat] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-4">
        {/* // @highlight-start */}
        <DropdownButton
          aria-label="Save options"
          icon={<Save />}
          options={formats}
          onClick={(_, value) => setFormat(value)}
        />
        <DropdownButton options={formats} onClick={(_, value) => setFormat(value)}>
          Export
        </DropdownButton>
        {/* // @highlight-end */}
      </div>
      <span role="status">{format ? `Selected format: ${format}` : "Choose a format."}</span>
    </div>
  );
}
