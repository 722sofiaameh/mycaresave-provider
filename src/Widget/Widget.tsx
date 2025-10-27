import React, { useState } from "react";
// import "./widget.css";

export default function Widget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mcs-widget">
      {/* Floating Button */}
      <button className="mcs-button" onClick={() => setOpen(!open)}>
        <img src="https://cdn.mycaresave.com/logo.png" alt="MyCareSave" />
      </button>

      {/* Slide-out Panel */}
      <div className={`mcs-panel ${open ? "open" : ""}`}>
        {/* Your side panel UI goes here */}
        <iframe
          src="https://app.mycaresave.com/provider-panel"
          title="MyCareSave"
          className="mcs-iframe"
        />
      </div>
    </div>
  );
}
