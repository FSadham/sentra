

import React from 'react';
import { ProgressSpinner } from 'primereact/progressspinner';

export default function Spiner() {
    return (
        <div className="card"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(255,255,255,0.6)", // شفاف
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 9999
        }}
        >
            <ProgressSpinner  />
        </div>
    );
}
        