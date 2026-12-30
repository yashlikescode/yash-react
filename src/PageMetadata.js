import React from "react";
import photos from "./AppComponents/Photos/selected-rows.json";
import { movies, origin, pages, profiles } from "./site";

const person = {
  "@type": "Person",
  "@id": origin + "/#yashasvi",
  name: "Yashasvi",
  alternateName: "yashlikescode",
  url: origin + "/",
  sameAs: Object.values(profiles),
};
const author = { "@id": person["@id"] };
const website = {
  "@type": "WebSite",
  "@id": origin + "/#website",
  name: "Yashasvi",
  url: origin + "/",
  author,
};

function structuredData(path) {
  const page = pages[path];
  const url = origin + path;
  const main = {
    "@type": page.type,
    "@id": url + "#page",
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": website["@id"] },
    author,
  };
  const profile = { ...person };

  if (path === "/") {
    main.mainEntity = author;
    profile.jobTitle = "Full-Stack Developer";
    profile.worksFor = { "@type": "Organization", name: "Tata Consultancy Services" };
    profile.knowsAbout = ["Java", "Spring Boot", "React", "Angular", "Python", "Generative AI"];
    profile.email = "kmryashasvi@gmail.com";
  } else if (path === movies.path) {
    main.mainEntity = {
      "@type": "WebApplication",
      name: "MoviesDB",
      url: movies.url,
      creator: author,
      applicationCategory: "EntertainmentApplication",
      description: "A movie collection app that recommends films based on a user’s activity.",
    };
  } else if (path === "/photo") {
    main.primaryImageOfPage = {
      "@type": "ImageObject",
      contentUrl: origin + photos[0].preview,
      caption: photos[0].alt,
      creator: author,
    };
  }

  return { "@context": "https://schema.org", "@graph": [website, profile, main] };
}

export function PageMetadata({ path }) {
  const page = pages[path];
  if (!page) {
    return (
      <>
        <title>Page not found | Yashasvi</title>
        <meta name="robots" content="noindex, follow" />
      </>
    );
  }

  const { title, description, image, imageAlt } = page;
  const url = origin + path;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
      />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Yashasvi" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={origin + image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={origin + image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(path)).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
