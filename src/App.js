import React, { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import { Header } from "./AppComponents/Header";
import { Main } from "./AppComponents/Main";
import { Footer } from "./AppComponents/Footer";
import Photos from "./AppComponents/Photos/Photos";
import { MoviesDB } from "./AppComponents/MoviesDB";
import { PageMetadata } from "./PageMetadata";
import { movies } from "./site";

export { pages, origin } from "./site";

function NotFound() {
  return (
    <main className="portfolio">
      <section className="portfolio-section">
        <h1>Page not found</h1>
        <Link className="text-link" to="/">
          Return to Yashasvi’s portfolio
        </Link>
      </section>
    </main>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <>
      <PageMetadata path={path} />
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path={movies.path} element={<MoviesDB />} />
        <Route path="/photo" element={<Photos />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
