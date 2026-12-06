/*
 * Every page reads its content through these functions. Today they return
 * the local data files; with Sanity they become GROQ queries through
 * next-sanity's client, and nothing that calls them has to change.
 */
import { homeHero } from "./home";
import { navigation } from "./navigation";
import { siteSettings } from "./site";

export async function getSiteSettings() {
  return siteSettings;
}

export async function getNavigation() {
  return navigation;
}

export async function getHomeHero() {
  return homeHero;
}

export type * from "./types";
