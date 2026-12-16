import hooks from "@enterwell/react-hooks/package";
import mui from "@enterwell/react-mui-hooks/package";
import ui from "@enterwell/react-ui/package";

export const packages = [
  {
    id: "react-ui",
    name: "React UI",
    description: "Material UI components for forms, dialogs, navigation, and more.",
    section: "Components",
    metadata: ui,
  },
  {
    id: "react-hooks",
    name: "React Hooks",
    description: "Reusable hooks for state, async operations, and DOM events.",
    section: "Hooks",
    metadata: hooks,
  },
  {
    id: "react-mui-hooks",
    name: "MUI Hooks",
    description: "Hooks for managing data, pagination, and selection in MUI X grids.",
    section: "Hooks",
    metadata: mui,
  },
] as const;
