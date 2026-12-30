import React from "react";
import { Link } from "react-router-dom";
import { movies } from "../site";

export function MoviesDB() {
  return (
    <main className="portfolio">
      <article className="portfolio-section case-study">
        <div className="section-kicker">
          <Link to="/#project-section">↖ SELECTED WORK</Link>
          <span>PROJECT BY YASHASVI</span>
        </div>
        <h1>MoviesDB</h1>
        <p className="case-intro">
          I built MoviesDB so people can keep a personal movie collection and get recommendations
          based on their activity. Two design decisions shaped the app. I cached film details for
          fast repeat lookups and used each viewer’s activity to personalize suggestions.
        </p>
        <div className="case-links">
          <a className="text-link" href={movies.url}>
            Try MoviesDB ↗
          </a>
          <a className="text-link" href={movies.github}>
            See the code on GitHub ↗
          </a>
        </div>

        <h2>How the four services work together</h2>
        <p>
          I split MoviesDB into four parts I can deploy independently. The Angular frontend lets
          people manage their collections. The Node.js service handles movie data. An authentication
          service controls access with JSON Web Tokens and user roles. A separate FastAPI service
          generates recommendations.
        </p>

        <h2>Faster movie lookups</h2>
        <p>
          Each time someone looks up a film, the app needs details from the Open Movie Database
          (OMDb). I cached those responses so repeated lookups could reuse the same data. In my
          tests, the cache served 85% of lookups and repeat request time fell from 350 milliseconds
          to 15 milliseconds.
        </p>

        <h2>Personalized recommendations</h2>
        <p>
          A shared movie record can tell you about a film, but it says little about an individual
          viewer’s taste. I used vector embeddings to represent each viewer’s activity. The FastAPI
          service retrieves relevant activity and uses it as context when generating suggestions.
          This technique is called retrieval-augmented generation (RAG).
        </p>
        <p>
          Across 50 test queries, I measured 85% relevance in the top five results. The
          recommendation service returned suggestions in 1.2 seconds during testing.
        </p>
        <Link className="text-link" to="/#connect">
          Contact Yashasvi ↗
        </Link>
      </article>
    </main>
  );
}
