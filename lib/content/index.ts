/*
 * Every page reads its content through these functions. Today they return
 * the local data files; with Sanity they become GROQ queries through
 * next-sanity's client, and nothing that calls them has to change.
 */
import { footer } from "./footer";
import { homeHero } from "./home";
import { homePage } from "./homePage";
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

export async function getHomePage() {
  return homePage;
}

export async function getFooter() {
  return footer;
}

export type * from "./types";
