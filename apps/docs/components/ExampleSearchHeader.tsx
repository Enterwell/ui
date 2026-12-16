"use client";

import { SearchHeader } from "@enterwell/react-ui";
import { useState } from "react";

export function ExampleSearchHeader() {
  const [query, setQuery] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      {/* // @highlight-start */}
      <SearchHeader variant="h4" onSubmit={setQuery} placeholder="Search by term">
        Search
      </SearchHeader>
      {/* // @highlight-end */}
      <span role="status">
        {query ? `You searched for “${query}”` : "Press Enter to submit a search."}
      </span>
    </div>
  );
}
