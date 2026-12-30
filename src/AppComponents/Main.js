import React from "react";
import { Home } from "./MainComponents/Home.js";
import { Link } from "react-router-dom";
import { movies, profiles } from "../site";
import "./portfolio.css";

const websites = [
  {
    number: "01",
    name: "REVY",
    category: "ENVIRONMENTAL SOLUTIONS",
    description:
      "A digital presence for a company working on bioremediation, wastewater, and sustainable resource management.",
    url: "https://www.revy.co.in/",
    theme: "revy",
    mark: "R",
    domain: "revy.co.in",
  },
  {
    number: "02",
    name: "Aventra Systems",
    category: "INDUSTRIAL TECHNOLOGY",
    description:
      "A website bringing together industrial engineering, digital systems, and consulting for growing businesses.",
    url: "https://www.aventrasystems.in/",
    theme: "aventra",
    mark: "A",
    domain: "aventrasystems.in",
  },
  {
    number: "03",
    name: "Apex Marketing",
    category: "ELECTRICAL ENGINEERING",
    description:
      "A digital home for an established electrical panel manufacturer and its range of industrial solutions.",
    url: "https://www.apexjsr.in/",
    theme: "apex",
    mark: "A",
    domain: "apexjsr.in",
  },
];

const roles = [
  [
    "2025 — Present",
    "Tata Consultancy Services",
    "Full-Stack & Gen AI Developer",
    "Built REST APIs and Spring Boot services for enterprise workflows, and an Angular data grid that handles 50,000 rows.",
  ],
  [
    "2024 — 2025",
    "Apex Marketing",
    "Full-Stack & Gen AI Developer",
    "Developed React and Node.js applications and automated deployments with Docker and AWS.",
  ],
  [
    "2024",
    "Vandhana International",
    "Full-Stack Developer",
    "Built Django and MySQL tools for attendance and employee management.",
  ],
  [
    "2023 — 2024",
    "REVY Environmental Solutions",
    "Full-Stack Developer",
    "Built onboarding workflows for environmental services clients with Angular, FastAPI and PostgreSQL.",
  ],
];

const ExternalLink = ({ href, children, className = "" }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">
    {children} <span aria-hidden="true">↗</span>
  </a>
);

export const Main = () => (
  <main>
    <Home />
    <div className="portfolio">
      <section className="portfolio-section intro-section" id="experiences-section">
        <div className="section-kicker">
          <span>01 / WHAT I DO</span>
          <span>THOUGHTFUL SOFTWARE, BUILT TO LAST</span>
        </div>
        <div className="intro-grid">
          <h2>
            Full-stack development <em>and AI.</em>
          </h2>
          <div className="intro-copy">
            <p>
              I’m Yashasvi, also known as yashlikescode on GitHub. At Tata Consultancy Services
              (TCS), I build enterprise software. My independent projects include client websites,
              mobile apps and a movie recommendation service.
            </p>
            <a href="#project-section" className="text-link">
              Explore selected work <span>↘</span>
            </a>
          </div>
        </div>
        <div className="capability-grid">
          <div>
            <span>01</span>
            <h3>Web applications</h3>
            <p>
              I use React and Angular to build interfaces for tasks like editing thousands of
              records in a single grid.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>Backend services</h3>
            <p>
              I build REST APIs with Java and Spring Boot, and use PostgreSQL indexes and Redis
              caching to speed up frequent queries.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Generative AI</h3>
            <p>
              I use Python and language models to match companies with their parent organizations
              and suggest movies based on viewing activity.
            </p>
          </div>
        </div>
      </section>

      <section className="portfolio-section work-section" id="project-section">
        <div className="section-kicker">
          <span>02 / SELECTED WORK</span>
          <span>CLIENT WEBSITES & DIGITAL PRODUCTS</span>
        </div>
        <div className="section-heading">
          <h2>
            Client <br />
            <em>websites.</em>
          </h2>
          <p>
            I built these sites for businesses in environmental services, industrial technology and
            electrical engineering.
          </p>
        </div>
        <div className="website-grid">
          {websites.map((site) => (
            <article className="website-card" key={site.name}>
              <a
                className={`website-visual ${site.theme}`}
                href={site.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${site.name} website`}
              >
                <div className="visual-top">
                  <span>● &nbsp; ● &nbsp; ●</span>
                  <span>{site.domain}</span>
                  <span>↗</span>
                </div>
                <div className="visual-content">
                  <span className="visual-mark">{site.mark}</span>
                  <span className="visual-name">{site.name}</span>
                  <span className="visual-rule" />
                  <small>{site.category}</small>
                </div>
                <span className="visual-index">{site.number}</span>
              </a>
              <div className="card-meta">
                <span>WEBSITE DEVELOPMENT</span>
                <span>{site.number} / 03</span>
              </div>
              <div className="card-title">
                <h3>{site.name}</h3>
                <ExternalLink href={site.url} className="round-link">
                  <span className="sr-only">Visit {site.name}</span>
                </ExternalLink>
              </div>
              <p>{site.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section products-section" id="products">
        <div className="section-kicker">
          <span>03 / PRODUCTS</span>
          <span>BUILT BEYOND THE BROWSER</span>
        </div>
        <div className="section-heading">
          <h2>
            Web, Android <br />
            <em>and Windows apps.</em>
          </h2>
          <p>
            My personal projects include MoviesDB, programming references and tools for working with
            matrices.
          </p>
        </div>
        <div className="product-grid">
          <article className="product-card product-ai">
            <div className="product-icon">✳</div>
            <div className="product-bottom">
              <span className="product-label">GENERATIVE AI · MICROSERVICES</span>
              <h3>MoviesDB</h3>
              <p>
                Keep a movie collection and discover films through personalized recommendations. I
                built the recommendation service with FastAPI.
              </p>
              <Link className="product-link" to={movies.path}>
                Read the MoviesDB case study ↗
              </Link>
            </div>
          </article>
          <article className="product-card product-android">
            <div className="product-icon">↗</div>
            <div className="product-bottom">
              <span className="product-label">ANDROID · GOOGLE PLAY</span>
              <h3>Android utilities</h3>
              <p>
                My Android apps include a C++ STL reference, a determinant calculator and Matrix
                Man, a tool for matrix operations.
              </p>
              <ExternalLink
                href="https://play.google.com/store/apps/dev?id=6866879052780294015"
                className="product-link"
              >
                Explore Android apps
              </ExternalLink>
            </div>
          </article>
          <article className="product-card product-windows">
            <div className="windows-mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="product-bottom">
              <span className="product-label">DESKTOP · MICROSOFT STORE</span>
              <h3>C++ STL Examples</h3>
              <p>
                A Windows reference for the C++ Standard Template Library with examples of
                containers, iterators and algorithms.
              </p>
              <ExternalLink
                href="https://apps.microsoft.com/store/detail/9P66K63MSGZ7?cid=DevShareMCLPCS"
                className="product-link"
              >
                View on Microsoft Store
              </ExternalLink>
            </div>
          </article>
        </div>
      </section>

      <section className="portfolio-section experience-section" id="whole-certifications">
        <div className="section-kicker">
          <span>04 / EXPERIENCE</span>
          <span>THE WORK BEHIND THE WORK</span>
        </div>
        <div className="experience-layout">
          <div>
            <h2>
              Work <br />
              <em>experience.</em>
            </h2>
            <p className="experience-intro">
              I studied Electronics and Communication Engineering at Gati Shakti Vishwavidyalaya. I
              joined TCS in January 2025 and earned the GitHub Copilot certification in June 2026.
            </p>
            <a className="text-link" href="/Resume.pdf" target="_blank" rel="noreferrer">
              View full resume <span>↗</span>
            </a>
          </div>
          <div className="role-list">
            {roles.map(([date, company, role, description]) => (
              <article className="role" key={company}>
                <span>{date}</span>
                <div>
                  <h3>{company}</h3>
                  <h4>{role}</h4>
                  <p>{description}</p>
                </div>
                <span aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="connect">
        <div className="contact-inner">
          <div className="section-kicker">
            <span>05 / LET’S CONNECT</span>
            <span>HAVE A PROJECT IN MIND?</span>
          </div>
          <div className="contact-layout">
            <div>
              <h2>
                Let’s build something
                <br />
                <em>worth using.</em>
              </h2>
              <p>
                To discuss a website, application or AI project, email me at kmryashasvi@gmail.com.
              </p>
              <a className="contact-button" href="mailto:kmryashasvi@gmail.com">
                Start a conversation <span>↗</span>
              </a>
            </div>
            <div className="contact-details" id="social-section">
              <span>FIND ME ONLINE</span>
              <ExternalLink href={profiles.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={profiles.github}>GitHub</ExternalLink>
              <a href="mailto:kmryashasvi@gmail.com">
                Email <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
);
