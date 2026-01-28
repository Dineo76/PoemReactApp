import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { PoetryProvider } from "./context/PoetryContext";


ReactDOM.createRoot(document.getElementById("root")).render(
<React.StrictMode>
<PoetryProvider>
<App />
</PoetryProvider>
</React.StrictMode>
);