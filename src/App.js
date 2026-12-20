import React from "react";
import { Header } from "./AppComponents/Header.js";
import { Main } from "./AppComponents/Main.js";
import { Footer } from "./AppComponents/Footer.js";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Photos from "./AppComponents/Photos/Photos.jsx";

function App() {

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/photo" element={<Photos />} />
        <Route path="/" element={<Main />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
