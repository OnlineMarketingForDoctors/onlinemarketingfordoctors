import { clients } from "./clients";
import type { HomeHero } from "./types";

export const homeHero: HomeHero = {
  heading:
    "Looking for a Medical Marketing Agency That Delivers Sustainable, Tracked Patient Growth for Your Clinic?",
  subheading:
    "We help clinics attract and convert more qualified patients through a proven, data-driven marketing system – with clear tracking from enquiry to booked procedures, so you can see what is driving real growth.",
  ctaLead: "Find out if our system is the right fit for your clinic.",
  primaryCta: { label: "Book a strategy call", href: "/discovery-call-booking/" },
  secondaryCta: { label: "Learn more", href: "#more" },
  // Cards sit over oceans and empty land, clear of the pins they point to.
  cards: [
    { client: clients.zacco, x: 1, y: 2, rot: -2, dur: 12, delay: -2 },
    { client: clients.palacio, x: 3, y: 46, rot: 2, dur: 13.5, delay: -6 },
    { client: clients.alfie, x: 29, y: -9, avatarRight: true, rot: -3, dur: 11, delay: -4 },
    { client: clients.siddiqui, x: 28, y: 22, avatarRight: true, rot: 2, dur: 14, delay: -8 },
    { client: clients.supriya, x: 50, y: -9, rot: 3, dur: 12.5, delay: -1 },
    { client: clients.vekris, x: 43, y: 47, rot: -2, dur: 13, delay: -5 },
    { client: clients.mehta, x: 64, y: 17, rot: 2, dur: 11.5, delay: -7 },
    { client: clients.nadin, x: 80, y: 40, rot: -3, dur: 12, delay: -3 },
    { client: clients.mcconnell, x: 63, y: 64, avatarRight: true, rot: 2, dur: 14.5, delay: -9 },
    { client: clients.atlantis, x: 66, y: 86, avatarRight: true, rot: -2, dur: 13, delay: -2 },
  ],
  extraPins: [
    { city: "Dublin", location: { lat: 53.35, lng: -6.26 } },
    { city: "Cambridge", location: { lat: 52.2, lng: 0.12 } },
    { city: "Gold Coast", location: { lat: -28.0, lng: 153.4 } },
    { city: "Coffs Harbour", location: { lat: -30.3, lng: 153.11 } },
    { city: "Auckland", location: { lat: -36.85, lng: 174.76 } },
  ],
  showreel: {
    preview: "/assets/video/omd-showreel-preview.mp4",
    film: "/assets/video/omd-showreel.mp4",
    poster: "/assets/video/omd-showreel-poster.webp",
    title: "Meet OMD",
    caption: "Watch the 75-second film",
  },
};
