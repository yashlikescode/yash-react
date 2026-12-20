import React from "react";
import { Home } from "./MainComponents/Home.js";
import "./portfolio.css";

const websites = [
  { number: "01", name: "REVY", category: "ENVIRONMENTAL SOLUTIONS", description: "A digital presence for a company working on bioremediation, wastewater, and sustainable resource management.", url: "https://www.revy.co.in/", theme: "revy", mark: "R", domain: "revy.co.in" },
  { number: "02", name: "Aventra Systems", category: "INDUSTRIAL TECHNOLOGY", description: "A website bringing together industrial engineering, digital systems, and consulting for growing businesses.", url: "https://www.aventrasystems.in/", theme: "aventra", mark: "A", domain: "aventrasystems.in" },
  { number: "03", name: "Apex Marketing", category: "ELECTRICAL ENGINEERING", description: "A digital home for an established electrical panel manufacturer and its range of industrial solutions.", url: "https://www.apexjsr.in/", theme: "apex", mark: "A", domain: "apexjsr.in" },
];

const roles = [
  ["2025 — Present", "Tata Consultancy Services", "Full-Stack & Gen AI Developer", "Enterprise applications, backend services, and AI-assisted automation."],
  ["2024 — 2025", "Apex Marketing", "Full-Stack & Gen AI Developer", "Web applications, APIs, and deployment workflows."],
  ["2024", "Vandhana International", "Full-Stack Developer", "Business applications and operational workflows."],
  ["2023 — 2024", "REVY Environmental Solutions", "Full-Stack Developer", "Application development and digital workflows for environmental services."],
];

const ExternalLink = ({ href, children, className = "" }) => <a className={className} href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>;

export const Main = () => (
  <main>
    <Home />
    <div className="portfolio">
      <section className="portfolio-section intro-section" id="experiences-section">
        <div className="section-kicker"><span>01 / WHAT I DO</span><span>THOUGHTFUL SOFTWARE, BUILT TO LAST</span></div>
        <div className="intro-grid">
          <h2>Good ideas deserve <em>great execution.</em></h2>
          <div className="intro-copy"><p>I work with businesses to turn complex challenges into useful digital products. From a first idea to a live application, I bring design-minded thinking and practical engineering together.</p><a href="#project-section" className="text-link">Explore selected work <span>↘</span></a></div>
        </div>
        <div className="capability-grid">
          <div><span>01</span><h3>Web experiences</h3><p>Distinctive, responsive websites and applications built around your business.</p></div>
          <div><span>02</span><h3>Product engineering</h3><p>Full-stack applications, APIs, and systems designed for real-world use.</p></div>
          <div><span>03</span><h3>AI & automation</h3><p>Practical AI features and automated workflows that make technology more useful.</p></div>
        </div>
      </section>

      <section className="portfolio-section work-section" id="project-section">
        <div className="section-kicker"><span>02 / SELECTED WORK</span><span>CLIENT WEBSITES & DIGITAL PRODUCTS</span></div>
        <div className="section-heading"><h2>Work made for<br /><em>the real world.</em></h2><p>A selection of websites and products built across industries, platforms, and ideas.</p></div>
        <div className="website-grid">
          {websites.map((site) => <article className="website-card" key={site.name}>
            <a className={`website-visual ${site.theme}`} href={site.url} target="_blank" rel="noreferrer" aria-label={`Visit ${site.name} website`}>
              <div className="visual-top"><span>● &nbsp; ● &nbsp; ●</span><span>{site.domain}</span><span>↗</span></div>
              <div className="visual-content"><span className="visual-mark">{site.mark}</span><span className="visual-name">{site.name}</span><span className="visual-rule" /><small>{site.category}</small></div>
              <span className="visual-index">{site.number}</span>
            </a>
            <div className="card-meta"><span>WEBSITE DEVELOPMENT</span><span>{site.number} / 03</span></div>
            <div className="card-title"><h3>{site.name}</h3><ExternalLink href={site.url} className="round-link"><span className="sr-only">Visit {site.name}</span></ExternalLink></div>
            <p>{site.description}</p>
          </article>)}
        </div>
      </section>

      <section className="portfolio-section products-section">
        <div className="section-kicker"><span>03 / PRODUCTS</span><span>BUILT BEYOND THE BROWSER</span></div>
        <div className="section-heading"><h2>Ideas, shipped<br /><em>across platforms.</em></h2><p>From developer utilities to an AI-powered movie collection, I enjoy building products that solve specific problems.</p></div>
        <div className="product-grid">
          <article className="product-card product-ai"><div className="product-icon">✳</div><div className="product-bottom"><span className="product-label">GENERATIVE AI · MICROSERVICES</span><h3>Movie collection app</h3><p>A generative AI application for storing movies, built with a microservices architecture.</p><span className="product-note">PERSONAL PRODUCT</span></div></article>
          <article className="product-card product-android"><div className="product-icon">↗</div><div className="product-bottom"><span className="product-label">ANDROID · GOOGLE PLAY</span><h3>Apps for curious minds</h3><p>A collection of developer tools, learning resources, and everyday utilities published on Google Play.</p><ExternalLink href="https://play.google.com/store/apps/dev?id=6866879052780294015" className="product-link">Explore Android apps</ExternalLink></div></article>
          <article className="product-card product-windows"><div className="windows-mark" aria-hidden="true"><i/><i/><i/><i/></div><div className="product-bottom"><span className="product-label">DESKTOP · MICROSOFT STORE</span><h3>Built for Windows</h3><p>A desktop application published on the Microsoft Store, extending the product experience to Windows.</p><ExternalLink href="https://apps.microsoft.com/store/detail/9P66K63MSGZ7?cid=DevShareMCLPCS" className="product-link">View on Microsoft Store</ExternalLink></div></article>
        </div>
      </section>

      <section className="portfolio-section experience-section" id="whole-certifications">
        <div className="section-kicker"><span>04 / EXPERIENCE</span><span>THE WORK BEHIND THE WORK</span></div>
        <div className="experience-layout"><div><h2>Built on<br /><em>experience.</em></h2><p className="experience-intro">A background spanning enterprise software, growing businesses, and independent product development.</p><a className="text-link" href="/Resume.pdf" target="_blank" rel="noreferrer">View full resume <span>↗</span></a></div>
          <div className="role-list">{roles.map(([date, company, role, description]) => <article className="role" key={company}><span>{date}</span><div><h3>{company}</h3><h4>{role}</h4><p>{description}</p></div><span aria-hidden="true">↗</span></article>)}</div></div>
      </section>

      <section className="contact-section" id="connect"><div className="contact-inner"><div className="section-kicker"><span>05 / LET’S CONNECT</span><span>HAVE A PROJECT IN MIND?</span></div><div className="contact-layout"><div><h2>Let’s build something<br /><em>worth using.</em></h2><p>Have an idea, a challenge, or a project that needs the right technical partner? Let’s talk.</p><a className="contact-button" href="mailto:kmryashasvi@gmail.com">Start a conversation <span>↗</span></a></div><div className="contact-details" id="social-section"><span>FIND ME ONLINE</span><ExternalLink href="https://www.linkedin.com/in/kmryashasvi/">LinkedIn</ExternalLink><ExternalLink href="https://github.com/yashlikescode">GitHub</ExternalLink><a href="mailto:kmryashasvi@gmail.com">Email <span>↗</span></a></div></div></div></section>
    </div>
  </main>
);
