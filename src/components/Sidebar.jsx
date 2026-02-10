import React, { useState } from "react";
import "../css/sidebar.css";
import {Link} from 'react-router-dom';
export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Sidebar toggle button (3 dots) */}
      <div className="sidebar-toggle" onClick={() => setOpen(!open)}>
        ::
      </div>

      {/* Overlay */}
      {open && <div className="sidebar-overlay" onClick={() => setOpen(false)}></div>}

      {/* Sidebar */}
      <div className={`sidebar ${open ? "open" : ""}`}>
        <h3 className="sidebar-title">Menu</h3>
        <ul className="sidebar-links">
          <li>
            <a href="https://drive.google.com/file/d/1mjI192-k1r3aEAOh-fCxjEcWK_lX18AG/view?usp=drivesdk" target="_blank" rel="noreferrer">
              📄 Resume
            </a>
          </li>
          <li>
          <li>
            <Link to='project/'> 📁 projects</Link>
          </li>

          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/irfan"
              target="_blank"
              rel="noreferrer"
            >
              🔗 LinkedIn
            </a>
          </li>
           
          <li>
            <a
              href="https://github.com/MuhammedIrfan-tech"
              target="_blank"
              rel="noreferrer"
            >
              🔗 Github
            </a>
          </li>
          <li>
            <a href="#contact">👤 My Details</a>
          </li>
        </ul>
      </div>
    </>
  );
}
