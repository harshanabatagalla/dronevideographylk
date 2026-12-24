import type { BlogPost } from "@/lib/blog";

export const droneMap: BlogPost = {
  slug: "sri-lanka-drone-map-how-to-read-it",
  title: "The Sri Lanka drone map: how to read it before you fly",
  seoTitle: "Sri Lanka Drone Map: What the Zones Mean",
  description:
    "How to read the official CAASL drone map for Sri Lanka: the two layers, the four zone types and colours, what it leaves out and what to do next.",
  excerpt:
    "A plain guide to the CAASL drone zone map: what each zone type and colour means, which layers to switch on and what to do once you have checked your spot.",
  category: "Rules",
  published: "2026-12-24",
  updated: "2026-12-24",
  cover: "kandalama-reservoir",
  keywords: [
    "Sri Lanka drone map",
    "CAASL drone map",
    "drone zone map Sri Lanka",
    "drone restrictions map Sri Lanka",
    "Sri Lanka drone no fly map",
  ],
  intro: [
    "Before any outdoor flight in Sri Lanka you are expected to check the place on the official drone zone map. Many people skip it, because it looks like an ordinary web map with a few marks on it. How you read it decides if your flight plan holds up, so it is worth five minutes.",
    "This guide explains what the Civil Aviation Authority of Sri Lanka (CAASL) says the map is for, what its four zone types and colours mean, what it cannot tell you and what to do next. We looked at the live map on 24 December 2026 while writing it.",
  ],
  blocks: [
    { type: "h2", id: "what-it-is", text: "What the map is" },
    {
      type: "p",
      text: "CAASL built the map under Section 11 of SLCAIS 053 Edition 02, the drone standard that has been fully in force since 1 September 2025. The page says the map outlines designated areas based on safety, security, privacy, environmental and other regulatory considerations. It asks you to check the map before any drone operation, and it warns that zone information may change.",
    },
    {
      type: "p",
      text: "You can open it at any time on the [CAASL drone zone map](https://portal.caa.lk/drone/map.html). It is a normal web map that you can zoom and drag, with a fullscreen button, drawn on an OpenStreetMap base. It sits inside the CAASL drone portal, and the menu at the top of the portal has three buttons: Home, Map and Apply.",
    },

    { type: "h2", id: "layers", text: "The two layers" },
    {
      type: "p",
      text: "A small box in the top corner of the map has two switches: **No Fly Zones** and **Airports and AF Bases**. Both are ticked when the page opens. Leave both on. If you switch one off to make the map tidier, you can miss the very zone that stops your flight.",
    },
    {
      type: "p",
      text: "The airport layer matters even when you are not near a runway. On the map, grey wedges run out from the airports and air force bases, so the area that counts is longer than the airport itself. CAASL's own FAQ says that near an airport you need a consent letter from the airport's accountable manager to apply for airspace approval.",
    },
    {
      type: "photo",
      id: "mahaweli-reservoir-hills",
      caption: "The Mahaweli Reservoir seen from the hills. Even a quiet view like this goes through the zone map before we fly.",
    },

    { type: "h2", id: "zone-types", text: "The four zone types" },
    {
      type: "p",
      text: "Under the map there is a legend with four entries, each with its own colour. This is how they read, and what we do about each one.",
    },
    {
      type: "table",
      caption: "The legend on the CAASL drone zone map, with our plain reading of each type.",
      head: ["Type and colour", "What the map says", "What it means for you"],
      rows: [
        ["Restricted (red)", "Flight prohibited", "Do not plan a flight here. Choose another spot."],
        ["Altitude (grey)", "Maximum height limits apply", "You may be able to fly, but only under the height limit for that zone."],
        ["Authorization (dark yellow)", "Permission required", "You need that permission on top of the normal flight approval. Ask early."],
        ["Warning (bright yellow)", "Caution advised", "Read the warning, keep extra margin and fly carefully."],
      ],
    },
    {
      type: "p",
      text: "On the zoomed out map, red shows up as small patches and short lines, grey as the wedges around airports, and yellow as a circle around the Katunayake and Negombo area. Zoom in on your own spot before you decide anything, because the marks are small at island level.",
    },

    { type: "h2", id: "limits", text: "What the map cannot tell you" },
    {
      type: "p",
      text: "The map shows zones. It does not show everything that can stop a flight. It cannot tell you that a festival has closed the sky. During the 2025 Kandy Esala Perahera, CAASL suspended all drone operations over the procession route for the whole period, from 30 July to 9 August. That is why the map page itself says zone information may change, and why you should check again close to your date and not only when you first plan the trip.",
    },
    {
      type: "p",
      text: "It also does not replace the letters that some places ask for. A protected archaeological site needs a special approval or a no objection letter from the relevant authority, such as the Department of Archaeology. A wildlife area has its own manager, and a forest reserve has another. Our guides to [drone no fly zones in Sri Lanka](/blog/drone-no-fly-zones-in-sri-lanka) and to [drone filming in Sri Lankan national parks](/blog/drone-filming-in-sri-lankan-national-parks) explain who to ask.",
    },

    { type: "h2", id: "steps", text: "A short way to check a spot" },
    {
      type: "ol",
      items: [
        "Open the map and zoom to the exact spot, not just the town. A hotel and a temple in the same town can sit in different zones.",
        "Keep both layers on, and look at everything around the spot, including airports and air force bases.",
        "Match what you see to the four types in the legend.",
        "Write down the zone type and the date you checked.",
        "If the spot is restricted, choose another one. If it needs permission or has a height limit, plan for that before you apply.",
        "Press the Continue to Application button at the bottom of the map page, or use the Apply button in the portal menu.",
      ],
    },

    { type: "h2", id: "after", text: "After you have checked" },
    {
      type: "p",
      text: "The map is only the first check. The drone and the pilot must be registered, a drone of 250 g or more needs insurance, and every outdoor flight needs approval on the CAASL portal. CAASL passes the application to the Ministry of Defence for security clearance, and restricted areas need that clearance at least 14 days ahead. Our [permit guide](/sri-lanka-drone-rules/how-to-get-a-drone-permit) shows each step, and the [drone rules guide](/sri-lanka-drone-rules) lists the official sources.",
    },
    {
      type: "p",
      text: "If you would rather not do this yourself, we check every place on the map before we plan a shoot, and we tell you early what is possible. See our [travel drone videography service](/services/travel-drone-videography), or [send us your list of places](/contact) and we will check them for you.",
    },
  ],
  faqs: [
    {
      q: "Where is the official drone map for Sri Lanka?",
      a: "It is on the CAASL drone portal at [portal.caa.lk/drone/map.html](https://portal.caa.lk/drone/map.html). The top menu of the portal has Home, Map and Apply buttons.",
    },
    {
      q: "What do the zone types on the Sri Lanka drone map mean?",
      a: "The legend has four types. Restricted means flight prohibited. Altitude means maximum height limits apply. Authorization means permission is required. Warning means caution is advised.",
    },
    {
      q: "Is the drone map enough to fly legally?",
      a: "No. It is the first check. You still need the drone and the pilot registered with CAASL, insurance for a drone of 250 g or more, and flight approval on the CAASL portal for each flight.",
    },
    {
      q: "Can I fly near an airport in Sri Lanka?",
      a: "Only with extra approval. CAASL's FAQ says you need a consent letter from the airport's accountable manager to apply for airspace approval. The map shows airports and air force bases on their own layer.",
    },
    {
      q: "Does the map show temporary closures?",
      a: "Do not rely on it for that. The map page says zone information may change, and CAASL suspended drone flights over the Kandy Esala Perahera route in 2025. Check again close to your date.",
    },
  ],
  related: [
    "drone-no-fly-zones-in-sri-lanka",
    "drone-registration-and-flyer-id-in-sri-lanka",
    "bringing-a-drone-to-sri-lanka",
  ],
  ctaMessage: "Hi! Can you check a place on the drone map for me? The place and dates are: ",
};
