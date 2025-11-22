// prismicio.ts
import * as prismic from "@prismicio/client";

export const repositoryName = "stassessoria"; // ou seu nome no Prismic

export const createClient = (config: prismic.ClientConfig = {}) => {
  return prismic.createClient(repositoryName, config);
};
