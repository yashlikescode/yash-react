import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const sections = [
  ["Home", "cover-image", "nav-home"],
  ["Expertise", "experiences-section", "nav-exp"],
  ["Background", "whole-certifications", "nav-cert"],
  ["Projects", "project-section", "nav-project"],
  ["Links", "social-section", "nav-social"],
  ["Connect With Me", "connect", "nav-contact"],
];

export const Header = () => {
  const home = useLocation().pathname === "/";
  const closeButton = useRef(null);
  const closeMenu = () => closeButton.current?.click();

  useEffect(() => {
    if (!home) return;
    const shortcut = (event) => {
      if (event.altKey || event.metaKey || event.ctrlKey || !/^[1-6]$/.test(event.key)) return;
      const [, target] = sections[Number(event.key) - 1];
      document.getElementById(target)?.scrollIntoView();
      closeMenu();
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, [home]);

  return (
    <header>
      <nav
        id="nav-bar"
        className="navbar navbar-expand-lg fixed-top"
        data-bs-theme="dark"
        aria-label="Main"
      >
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            Yashasvi
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="offcanvasNavbar"
            aria-label="Portfolio sections"
          >
            <div className="offcanvas-header">
              <button
                ref={closeButton}
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              />
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                {home ? (
                  sections.map(([label, target, id], index) => (
                    <li className="nav-item" key={target}>
                      <a href={`#${target}`} id={id} className="nav-link" onClick={closeMenu}>
                        {label}
                        <span aria-hidden="true" className="keyhelp">
                          {index + 1}
                        </span>
                      </a>
                    </li>
                  ))
                ) : (
                  <>
                    <li className="nav-item">
                      <Link to="/" className="nav-link" onClick={closeMenu}>
                        Software portfolio
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link to="/#project-section" className="nav-link" onClick={closeMenu}>
                        Projects
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link to="/photo" className="nav-link" onClick={closeMenu}>
                        Photography
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
