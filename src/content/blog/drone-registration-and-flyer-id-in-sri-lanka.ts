import type { BlogPost } from "@/lib/blog";

export const registration: BlogPost = {
  slug: "drone-registration-and-flyer-id-in-sri-lanka",
  title: "Drone registration in Sri Lanka: the steps, the forms and the Flyer ID",
  seoTitle: "Drone Registration in Sri Lanka: Steps and Forms",
  description:
    "How to register a drone in Sri Lanka: which drones need it, the CAASL form and what it asks for, the ID label, selling a drone and the Flyer ID.",
  excerpt:
    "Two registrations come before a flight approval in Sri Lanka: your drone and you as the pilot. Here are the forms, what they ask for and what happens after.",
  category: "Rules",
  published: "2026-11-09",
  updated: "2026-12-31",
  cover: "lakegala-peak-meemure",
  keywords: [
    "drone registration Sri Lanka",
    "CAASL drone registration",
    "register a drone in Sri Lanka",
    "drone registration number Sri Lanka",
    "Flyer ID Sri Lanka",
  ],
  intro: [
    "Before you can ask for permission to fly a drone in Sri Lanka, two things must be registered with the Civil Aviation Authority of Sri Lanka (CAASL): your drone and you. Many visitors miss this, because older guides online skip it.",
    "This guide covers which drones need registration, the form to use, what to have ready and what to do when you sell the drone. We read the CAASL standard, SLCAIS 053 Edition 02, the CAASL drones page and its registration forms on 25 December 2026. Rules change, so confirm anything important with CAASL before you fly. Our [drone rules guide](/sri-lanka-drone-rules) lists the official sources.",
  ],
  blocks: [
    { type: "h2", id: "two", text: "The short answer" },
    {
      type: "p",
      text: "If your drone has a camera, register it with CAASL before you fly, even if it weighs less than 250 g. You pay a set fee, the registration lasts five years, and the drone must carry the stamp CAASL issues. You also register yourself as the pilot. Neither one is permission to fly. Each flight still needs its own approval.",
    },
    { type: "photo", id: "lakegala-peak-meemure", caption: "Lakegala peak above Meemure. Reaching a place like this starts long before take off, with registration and approval." },

    { type: "h2", id: "which", text: "Which drones must be registered" },
    {
      type: "table",
      caption: "Registration by type of drone, from SLCAIS 053 Edition 02.",
      head: ["Your drone", "Register it?"],
      rows: [
        ["250 g or less, with a camera (class C0)", "Yes"],
        ["250 g or less, with no camera or other sensor that records data", "No"],
        ["Heavier drones in classes C1, C2, C3 and C25+", "Yes, camera or not"],
        ["One you built yourself, above 250 g", "Yes"],
        ["One you built yourself, 250 g or less, with a camera", "Yes"],
        ["A toy marked on its box for children under 14", "No"],
      ],
    },
    {
      type: "p",
      text: "The toy rule is narrow. If the box does not say the drone is a toy for children under 14, CAASL does not count it as one. A small DJI drone has a camera, so it goes on the register. Weight matters for insurance instead, and our guide to [flying a drone under 250 g](/blog/flying-a-drone-under-250g-in-sri-lanka) explains the difference.",
    },

    { type: "h2", id: "drone", text: "How to register your drone" },
    {
      type: "p",
      text: "The Drone Registration link on the CAASL website opens its [drones page](https://www.caa.lk/en/drones). From there you have two routes: the online portal and the forms that you send by email.",
    },
    {
      type: "ol",
      items: [
        "Find your drone type on the CAASL approved list, which is on the drones page under how to import a drone. The registration form asks for its reference number, which looks like CAASL/APT/0133.",
        "Create an account on the [CAASL portal](https://portal.caa.lk/drone/). It sends a 6 digit code to your email address, and the account opens after you enter it. The portal takes your pilot and drone details with the flight application.",
        "If you need to register the drone by itself, use form CAA/OP/074, which CAASL lists under Manual Drone Applications. Send it by email to drone@caa.lk.",
        "Pay the fee when CAASL sends you the payment link.",
        "Fix the stamp to the drone when it arrives, and keep the proof of registration with you.",
      ],
    },
    {
      type: "p",
      text: "If you are not sure which route fits you, ask CAASL first at drone@caa.lk or on 011 2358819.",
    },

    { type: "h2", id: "form", text: "What the form asks for" },
    {
      type: "p",
      text: "Get these together before you start. Form CAA/OP/074 asks for all of them.",
    },
    {
      type: "ul",
      items: [
        "**Type of use.** You tick leisure or education, or you tick commercial, government and other work.",
        "**Owner.** Full name, date of birth, address, phone and email, with a national identity card or passport number. A company gives its business registration number and names a manager who is responsible.",
        "**The drone.** Maker, model, serial number and maximum take off weight. CAASL says the serial number is usually in or near the battery compartment, or on the box.",
        "**Two photos of the drone.** One of them must show the serial number.",
        "**The purchase.** The name of the seller, how you bought it, the date and any receipt you have.",
        "**The pilot.** Fill this in if someone other than the owner will fly.",
      ],
    },
    {
      type: "note",
      title: "Keep the receipt and the box",
      text: "The form asks about the purchase, and the box is one place to find the serial number. If you buy a used drone, ask the seller for both. Our guide to [buying a drone in Sri Lanka](/blog/buying-a-drone-in-sri-lanka) lists the other checks.",
    },

    { type: "h2", id: "label", text: "Your registration number and the stamp" },
    {
      type: "p",
      text: "A registered drone has to carry an identification stamp from CAASL. It shows the registration number and a QR code. The standard says the code holds at least the registration number, the owner's identity card number and emergency contact numbers, and the dates the registration starts and ends.",
    },
    {
      type: "p",
      text: "Whoever is flying must also have proof of registration at hand. If you lend the drone to a friend, the paper goes with it.",
    },

    { type: "h2", id: "sell", text: "If you sell the drone or stop flying it" },
    {
      type: "p",
      text: "Registration belongs to an owner as well as to a drone. When the drone changes hands, the new owner must register the change with CAASL before flying it, and the old owner must tell CAASL who has it now. If the drone is beyond repair or will no longer be used in Sri Lanka, the owner must tell CAASL that too. Form CAA/OP/075 covers both cases.",
    },

    { type: "photo", id: "hiriketiya-bay", caption: "Hiriketiya Bay on the south coast. A small camera drone flown here needs the same registration as a large one." },

    { type: "h2", id: "pilot", text: "Registering yourself and getting a Flyer ID" },
    {
      type: "p",
      text: "Anyone who flies a drone in Sri Lanka, apart from toys, must be registered with CAASL. For normal flights, called the open category, the standard asks for an online training course and a theory exam. When you pass you receive a Remote Pilot Competency Certificate, which CAASL also calls a Flyer ID. More complex flights need a practical test and a medical as well. Pilots must usually be over 16.",
    },
    {
      type: "p",
      text: "Visitors follow the same rules. A licence from another country does not replace the Flyer ID for normal flights. CAASL may accept one for more advanced flights, but its theory exam and medical still apply. The test subjects and all the papers are in [do you need a drone licence in Sri Lanka](/blog/do-you-need-a-drone-licence-in-sri-lanka).",
    },

    { type: "h2", id: "fees", text: "Fees and how long it takes" },
    {
      type: "p",
      text: "The standard says the drone registration and the Flyer ID each have a set fee, but the CAASL drones page does not list the amounts. Ask CAASL for the current figure before you budget. Our guide to [what a drone permit costs](/blog/drone-permit-cost-in-sri-lanka) covers the other costs.",
    },
    {
      type: "p",
      text: "The portal does not show a processing time. An older CAASL form, for registration and flying permission together, says CAASL replies with a payment link and the approval within 10 working days. Treat that as a guide and not a promise. Restricted areas need Ministry of Defence clearance at least 14 days ahead, so start weeks before your flight.",
    },

    { type: "h2", id: "carry", text: "After registration: what you still need" },
    {
      type: "ul",
      items: [
        "Flight approval for the exact place, date and time. The [permit guide](/sri-lanka-drone-rules/how-to-get-a-drone-permit) goes through the application.",
        "Third party insurance if the drone is heavier than 250 g. The minimum cover is in our [drone insurance guide](/blog/drone-insurance-in-sri-lanka).",
        "Extra letters for heritage sites, wildlife areas and private land.",
      ],
    },
    {
      type: "p",
      text: "Then keep to the flying rules: 120 m maximum height, the drone in sight, daylight only and no flying over crowds.",
    },

    { type: "h2", id: "alternative", text: "If your trip is short" },
    {
      type: "p",
      text: "For a few flights on one holiday, this is a lot of work. If you only want the footage, a local operator can fly for you and handle the approval. Read [hiring a pilot or flying your own](/blog/hire-a-drone-pilot-or-fly-your-own-in-sri-lanka) to compare.",
    },
  ],
  faqs: [
    {
      q: "How do I register a drone in Sri Lanka?",
      a: "Start from the CAASL drones page. Use the online portal, which takes your pilot and drone details, or email form CAA/OP/074 to drone@caa.lk with two photos of the drone and any receipt. You pay a set fee, and the drone must then carry the CAASL stamp. See [how to get a drone permit](/sri-lanka-drone-rules/how-to-get-a-drone-permit) for the flight approval that comes next.",
    },
    {
      q: "Does a drone under 250 g need to be registered in Sri Lanka?",
      a: "Yes, if it has a camera. The standard asks for registration of any small drone with a sensor that can record data. Insurance is the rule that depends on weight.",
    },
    {
      q: "How long does drone registration last in Sri Lanka?",
      a: "Five years, and you can renew it after that. The end date is part of the QR code on the CAASL stamp.",
    },
    {
      q: "How do I check the status of my drone registration?",
      a: "We found no public page for tracking a registration. If you applied on the CAASL portal, sign in there first. Otherwise ask CAASL at drone@caa.lk or on 011 2358819 and give the serial number of the drone.",
    },
    {
      q: "Do tourists need to register a drone in Sri Lanka?",
      a: "The registration rule has no exception for visitors, and the standard says people who do not live in Sri Lanka follow the same pilot rules. CAASL tells visitors who bring a drone for a short stay to skip the import steps and apply for flying approval on its portal.",
    },
    {
      q: "Can I fly as soon as my drone is registered?",
      a: "No. Registration only puts the drone on the CAASL list. Every outdoor flight still needs approval for its place, date and time.",
    },
  ],
  related: ["do-you-need-a-drone-licence-in-sri-lanka", "drone-insurance-in-sri-lanka", "drone-permit-cost-in-sri-lanka"],
  ctaMessage: "Hi! I'd like drone filming in Sri Lanka without arranging the registration myself. My dates and places are: ",
};
