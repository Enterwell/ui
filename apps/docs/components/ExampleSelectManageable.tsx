"use client";

import { Select, type SelectItem } from "@enterwell/react-ui";
import { Add, Edit } from "@mui/icons-material";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
} from "@mui/material";
import { useState } from "react";

export function ExampleSelectManageable() {
  const [value, setValue] = useState<SelectItem[]>([]);
  const [options, setOptions] = useState<SelectItem[]>([
    { value: "1", label: "One" },
    { value: "2", label: "Two" },
    { value: "3", label: "Three" },
    { value: "4", label: "Four" },
  ]);
  const [draft, setDraft] = useState<SelectItem | null>(null);

  function save() {
    if (!draft?.label?.trim()) return;
    const item = { value: draft.value || String(options.length + 1), label: draft.label.trim() };
    setOptions(
      draft.value ? options.map((o) => (o.value === item.value ? item : o)) : [...options, item],
    );
    setValue([item]);
    setDraft(null);
  }

  return (
    <Box sx={{ width: 400, maxWidth: "100%" }}>
      {/* // @highlight-start */}
      <Select
        label="Number"
        value={value}
        onChange={(_, value) => setValue(value)}
        options={options}
        displayOption={(option) => (
          <div className="flex w-full items-center justify-between">
            {option.label}
            <IconButton
              size="small"
              aria-label={`Edit ${option.label}`}
              onClick={(event) => {
                event.stopPropagation();
                setDraft(option);
              }}
            >
              <Edit fontSize="small" />
            </IconButton>
          </div>
        )}
        listEndDecorator={
          <Button
            fullWidth
            startIcon={<Add />}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setDraft({ value: "", label: "" })}
          >
            Add
          </Button>
        }
        fullWidth
      />
      {/* // @highlight-end */}
      <Dialog open={draft !== null} onClose={() => setDraft(null)}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <DialogTitle>{draft?.value ? "Edit option" : "Add option"}</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Label"
              value={draft?.label ?? ""}
              onChange={(event) => draft && setDraft({ ...draft, label: event.target.value })}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDraft(null)}>Cancel</Button>
            <Button type="submit" disabled={!draft?.label?.trim()}>
              Save
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
