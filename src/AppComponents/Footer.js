import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import copyim from "./footer_assets/copy.png";
import doneim from "./footer_assets/done.png";
import sign from "./footer_assets/signature.png";

export const Footer = () => {
  const [emailCopyStatus, setEmailCopyStatus] = useState(copyim);
  const [phoneCopyStatus, setPhoneCopyStatus] = useState(copyim);

  const copyText = (text, setStatus) => {
    navigator.clipboard
      .writeText(text)
      .then(() => setStatus(doneim))
      .catch((error) => console.error("Copy failed:", error));
    setTimeout(() => setStatus(copyim), 3000);
  };

  const year = new Date().getUTCFullYear();

  return (
    <footer className="web-foot">
      <div
        className="row"
        style={{
          color: "white",
          alignItems: "center",
          backgroundColor: "rgb(66, 135, 245)",
        }}
      >
        <div className="col firstrow" style={{ margin: "3%" }}>
          <img
            id="sign"
            width="141"
            height="65"
            loading="lazy"
            alt="Signature of Yashasvi"
            src={sign}
          />
        </div>

        <div className="col ctcme secrow" style={{ margin: "3%", marginRight: "20%" }}>
          <h2 id="cont" className="h3">
            Contact Me
          </h2>
          <button
            className="coppybut"
            style={{ padding: 0, border: 0, backgroundColor: "transparent" }}
            onClick={() => copyText("kmryashasvi@gmail.com", setEmailCopyStatus)}
          >
            kmryashasvi@gmail.com
            <img
              id="em-cpy"
              src={emailCopyStatus}
              alt="Copy"
              loading="lazy"
              width="48"
              height="48"
            />
          </button>
          <span aria-hidden="true" className="d-none d-sm-inline">
            {" "}
            |{" "}
          </span>
          <br className="d-sm-none" />
          <button
            className="coppybut"
            style={{
              border: 0,
              backgroundColor: "transparent",
            }}
            onClick={() => copyText("+91 8540904380", setPhoneCopyStatus)}
          >
            +91 8540904380
            <img
              id="ph-cpy"
              src={phoneCopyStatus}
              alt="Copy"
              loading="lazy"
              width="48"
              height="48"
            />
          </button>
        </div>
        <div style={{ height: "1px", backgroundColor: "rgb(148, 168, 223)" }}></div>
        <span className="text-start text-sm-center" style={{ marginBlock: "2%" }}>
          <Link
            rel="noopener noreferrer"
            target="_blank"
            style={{ color: "white" }}
            to="https://github.com/yashlikescode/yash-react"
          >
            Copyright © <span suppressHydrationWarning>{year}</span> Yashasvi
          </Link>
        </span>
        <div style={{ height: "1px", backgroundColor: "rgb(148, 168, 223)" }}></div>
        <div className="footer-navigation">
          <nav className="footer-view-toggle" aria-label="Portfolio view">
            <NavLink to="/" end className="footer-view-link">
              Software
            </NavLink>
            <NavLink to="/photo" className="footer-view-link">
              Photography
            </NavLink>
          </nav>
          <span className="footer-versions">
            Previous Versions:
            <Link
              rel="noopener noreferrer"
              className="web-link"
              target="_blank"
              style={{ color: "white" }}
              to="https://yashlikescode.github.io/personal-web/"
            >
              v2
            </Link>
            <Link
              rel="noopener noreferrer"
              className="web-link"
              target="_blank"
              style={{ color: "white" }}
              to="https://sites.google.com/view/kmryashasviyash/home"
            >
              v1
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
};
