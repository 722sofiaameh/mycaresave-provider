import React from "react";
import ReactDOM from "react-dom/client";
import Widget from "./Widget/Widget";

const container = document.createElement("div");
container.id = "mycaresave-widget-root";
document.body.appendChild(container);

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <Widget />
  </React.StrictMode>
);
