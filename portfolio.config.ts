import { definePortfolioConfig } from "./src/types/config";

export default definePortfolioConfig({
  site: {
    url: "https://lorenzocapalbo.com/",
    title: "Lorenzo Capalbo",
    description: "I design and build software products",
    author: "Lorenzo Capalbo",
    mail: "contact@lorenzocapalbo.com",
    lang: "en",
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/KL-B0",
      linkTitle: "Lorenzo Capalbo on GitHub",
    },
    {
      name: "gitlab",
      url: "https://gitlab.com/KL-B0",
      linkTitle: "Lorenzo Capalbo on GitLab",
    },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/lorenzo-capalbo/",
      linkTitle: "Lorenzo Capalbo on LinkedIn",
    },
    {
      name: "mail",
      url: "mailto:contact@lorenzocapalbo.com",
      linkTitle: "Send an email to Lorenzo Capalbo",
    },
  ],
});
