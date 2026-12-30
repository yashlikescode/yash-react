export const origin = "https://www.yasv.win";
export const profiles = {
  github: "https://github.com/yashlikescode",
  linkedin: "https://www.linkedin.com/in/kmryashasvi/",
};
export const movies = {
  path: "/projects/moviesdb",
  url: "https://moviesdb.yasv.win/",
  github: "https://github.com/Movies-DataBase",
};

export const pages = {
  "/": {
    title: "Yashasvi | Full-Stack & Generative AI Developer",
    description:
      "I’m Yashasvi, a full-stack developer at Tata Consultancy Services. Explore my Java, Spring Boot, React, Angular and generative AI projects.",
    type: "ProfilePage",
    image: "/previews/portfolio.jpg",
    imageAlt: "Yashasvi, full-stack developer at Tata Consultancy Services",
  },
  [movies.path]: {
    title: "MoviesDB | How Yashasvi Built a Movie Recommender",
    description:
      "How Yashasvi used Angular, Node.js and FastAPI to build MoviesDB, speed up movie lookups and personalize film recommendations.",
    type: "WebPage",
    image: "/previews/moviesdb.jpg",
    imageAlt: "MoviesDB, Yashasvi’s movie collection and recommendation project",
  },
  "/photo": {
    title: "Photography by Yashasvi | Street, Architecture & Nature",
    description:
      "Explore Yashasvi’s photographs of India, from Marine Drive and Qutub Minar to city skylines at dusk, birds on wires and quiet moments on the street.",
    type: "ImageGallery",
    image: "/previews/photography.jpg",
    imageAlt: "Photography by Yashasvi, featuring the stupa at Buddha Smriti Park",
  },
};
