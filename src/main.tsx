
  import { createRoot } from "react-dom/client";
  // Full site lives in ./app/App.tsx — swap the import back to restore it.
  import ComingSoon from "./app/ComingSoon.tsx";
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(<ComingSoon />);
