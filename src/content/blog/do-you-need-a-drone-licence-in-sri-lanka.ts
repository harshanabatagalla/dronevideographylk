import type { BlogPost } from "@/lib/blog";

export const droneLicence: BlogPost = {
  slug: "do-you-need-a-drone-licence-in-sri-lanka",
  title: "Do you need a drone licence in Sri Lanka? The test and the papers",
  seoTitle: "Drone Licence in Sri Lanka: Test and Papers",
  description:
    "Drone licence in Sri Lanka: the CAASL online test and Flyer ID, the pilot licence planned for commercial work, and the other papers you need before you fly.",
  excerpt:
    "People search for a drone licence in Sri Lanka and expect one card. What CAASL asks for is five separate papers. Here is each one, how the test works and what is planned for commercial pilots.",
  category: "Rules",
  published: "2026-12-24",
  updated: "2026-12-31",
  cover: "theppukulama-mountain",
  keywords: [
    "drone licence Sri Lanka",
    "drone license Sri Lanka",
    "do I need a licence to fly a drone in Sri Lanka",
    "CAASL Flyer ID",
    "drone licence test Sri Lanka",
    "drone pilot licence Sri Lanka",
  ],
  intro: [
    "People search for a drone licence in Sri Lanka and expect one card and one fee. No single card covers everything. The Civil Aviation Authority of Sri Lanka (CAASL) asks for several separate papers, and each answers a different question: is the drone known, is the pilot trained, is this flight allowed, and who pays if something goes wrong.",
    "This guide puts the papers side by side and lists them in the order to get them. It follows the current CAASL standard, SLCAIS 053 Edition 02, the CAASL pilot licence manual (SLCAP 4610) and the CAASL drones page, all read again on 31 December 2026. Rules change, so confirm anything important with CAASL before you fly.",
  ],
  blocks: [
    { type: "h2", id: "short-answer", text: "The short answer" },
    {
      type: "p",
      text: "Yes, you need a pilot certificate, and it is the nearest thing to a drone licence. CAASL calls it the Flyer ID, and you get it after online training and a test. On its own it does not let you fly. To fly legally you also need the drone registered, insurance if the drone is heavier than 250 g, and an approval for each flight at a named place and time.",
    },
    {
      type: "p",
      text: "This applies to visitors too. The standard says people who do not live in Sri Lanka follow the same rules as residents, and only toys sit outside them.",
    },

    { type: "h2", id: "five-papers", text: "The five papers" },
    {
      type: "table",
      caption: "The papers CAASL expects, in plain words.",
      head: ["Paper", "What it shows", "Who needs it", "Where it comes from"],
      rows: [
        ["Drone registration", "Your drone is on the CAASL list and carries its label", "Camera drones, including those under 250 g", "The CAASL portal, for a set fee. It lasts five years"],
        ["Flyer ID", "You passed the training and the theory exam", "Every pilot, visitors too. Toys are the exception", "CAASL online course and exam"],
        ["Flight approval", "This flight, at this place and time, is allowed", "Every outdoor flight", "The CAASL Drone Flight Approval Portal"],
        ["Insurance", "Someone pays if your drone hurts a person or damages property", "Drones heavier than 250 g", "An insurer. CAASL lists the minimum cover by weight"],
        ["Extra letters", "The people who manage the place agree", "Heritage sites, wildlife areas, forest reserves, private venues and some public places", "The authority or owner of that place"],
      ],
    },
    {
      type: "p",
      text: "The first two are about you and your drone, and they last. Flight approval is different, because you ask for it each time. Insurance depends on weight, and the extra letters depend on where you fly.",
    },

    {
      type: "p",
      text: "The weight of the drone decides the insurance. Read [flying a drone under 250 g](/blog/flying-a-drone-under-250g-in-sri-lanka) for small drones and [drone insurance in Sri Lanka](/blog/drone-insurance-in-sri-lanka) for the rest.",
    },

    { type: "h2", id: "flyer-id", text: "Why the Flyer ID is the closest thing to a licence" },
    {
      type: "p",
      text: "For normal flights, which CAASL calls the open category, you complete an online training course and pass a theory exam. CAASL then issues a Remote Pilot Competency Certificate, which it also calls a Flyer ID. Pilots must usually be over 16.",
    },
    {
      type: "p",
      text: "More complex flights need a practical test and a medical as well. A licence from another country does not replace the Flyer ID for normal flights. CAASL may accept one for more advanced flights, but its theory exam and medical still apply. So a certificate from home does not let you skip the Sri Lankan one.",
    },

    { type: "h2", id: "test", text: "What is in the drone licence test" },
    {
      type: "p",
      text: "The [current CAASL standard](https://www.caa.lk/images/stories/pdf/implementing_standards/sn053.pdf) says the test for normal flights is multiple choice and covers four subjects. An older CAASL document, the [pilot licence manual SLCAP 4610](https://www.caa.lk/images/stories/pdf/guidance_materials/subject_specific/flight_operations/SLCAP_4610.pdf) from January 2024, adds the pass mark and the topics inside each subject.",
    },
    {
      type: "table",
      caption: "The four subjects, with examples of topics from SLCAP 4610.",
      head: ["Subject", "What to study"],
      rows: [
        ["Safety and operating principles", "Checks before a flight, keeping the drone in sight, safe distances from people, lost signal, tiredness, alcohol and medicines"],
        ["Aviation regulation", "Section 80 of the Civil Aviation Act, the SLCAIS 053 standard, registration, zones, insurance, reporting accidents and privacy"],
        ["Meteorology", "Reading a forecast, wind and turbulence, cloud, lightning and visibility"],
        ["Flight performance", "How the drone flies, its limits, battery life, the control link and automatic flight modes"],
      ],
    },
    {
      type: "ul",
      items: [
        "**Pass mark:** 75%, according to SLCAP 4610.",
        "**Tries:** no more than two in 30 days.",
        "**How long it lasts:** the standard says the certificate for normal flights is valid for five years. The manual also says a theory pass is valid for 12 months, so apply for the certificate soon after you pass.",
        "**Proof of who you are:** a valid National Identity Card or passport when you apply.",
      ],
    },
    {
      type: "p",
      text: "The two documents do not agree on everything. The 2024 manual calls the training optional, while the 2025 standard says pilots must complete the online training and the exam. The standard is the newer rule, so plan to do both. For study, start with those two documents. We have not found an official set of past questions.",
    },

    { type: "h2", id: "commercial-licence", text: "The new pilot licence for commercial work" },
    {
      type: "p",
      text: "CAASL has announced a separate licence for people who fly drones for commercial and professional work. Its [news page](https://caa.lk/en/news/608-caasl-to-introduce-licensing-system-for-drone-pilots), last updated in March 2026, says the first evaluation for the licence has taken place. It describes the system as something still to be introduced. We found no start date on the CAASL pages we read, so ask CAASL before you take paid work.",
    },
    {
      type: "table",
      caption: "The two licence classes in SLCAP 4610, January 2024.",
      head: ["What it covers", "Class A", "Class S"],
      rows: [
        ["Meant for", "Hobby and private flying", "Commercial and other work, with a separate subclass for farming"],
        ["Theory test", "Multiple choice", "Multiple choice, and it can include written answers"],
        ["Practical test", "Not listed", "Yes, after the theory test"],
        ["Medical report", "Not listed", "Yes, from a doctor registered in Sri Lanka"],
        ["Security clearance", "The manual says all licence holders need it", "Yes, from the Ministry of Defence"],
      ],
    },
    {
      type: "p",
      text: "If you are hiring someone and not flying yourself, this is still useful. Ask to see the pilot's papers before you pay. Our guide to [choosing a drone videographer](/blog/how-to-choose-a-drone-videographer-in-sri-lanka) lists the questions to ask.",
    },
    {
      type: "photo",
      id: "aberdeen-falls",
      caption: "Aberdeen Falls near Ginigathhena. A flight like this starts with the papers, long before take off.",
    },

    { type: "h2", id: "order", text: "The order to get them in" },
    {
      type: "ol",
      items: [
        "Check your spot on the [CAASL drone zone map](https://portal.caa.lk/drone/map.html), so you know if the place is restricted before you spend anything. Our guide to [reading the drone map](/blog/sri-lanka-drone-map-how-to-read-it) shows how.",
        "Register as a pilot and pass the online training and theory exam to get your Flyer ID.",
        "Register the drone and fix the CAASL label to it.",
        "Buy third party insurance if the drone is heavier than 250 g. The minimum cover depends on weight, and our [drone insurance guide](/blog/drone-insurance-in-sri-lanka) has the CAASL table.",
        "Collect any extra letters for the place, for example from the Department of Archaeology for a heritage site.",
        "Apply for flight approval on the CAASL portal, with the exact places, dates and times.",
        "Wait for the approval. CAASL passes the application to the Ministry of Defence for security clearance, and restricted areas need that clearance at least 14 days ahead.",
      ],
    },
    {
      type: "p",
      text: "CAASL does not publish a fixed processing time, so start as early as you can and never fly before the approval arrives. Our [permit guide](/sri-lanka-drone-rules/how-to-get-a-drone-permit) shows each step of the application.",
    },

    { type: "h2", id: "cost", text: "What it costs" },
    {
      type: "p",
      text: "CAASL says drone registration and the Flyer ID are issued on payment of a set fee. Its drones page does not list the amounts, and we do not quote a figure we cannot check. Ask CAASL before you apply, or read our guide to [what a drone permit costs in Sri Lanka](/blog/drone-permit-cost-in-sri-lanka), which separates the money from the time.",
    },
    {
      type: "p",
      text: "Insurance is a separate cost, paid to an insurer. The CAASL table gives the minimum cover, which is the most the policy pays out for damage to others. It is not the price of the policy.",
    },

    { type: "h2", id: "carry", text: "What to carry when you fly" },
    {
      type: "ul",
      items: [
        "Your flight approval from the CAASL portal",
        "Proof of drone registration",
        "Your Flyer ID",
        "Your insurance policy, if the drone is heavier than 250 g",
        "A copy of your passport biodata page for a leisure flight, because the application asks for it",
      ],
    },
    {
      type: "p",
      text: "Fly only at the places and times in the approval, and keep to the flying rules: 120 m maximum height, the drone in sight, daylight only and no flying over crowds.",
    },

    { type: "h2", id: "short-trip", text: "If you are only here for a week" },
    {
      type: "p",
      text: "On a short trip the papers can take longer than the flying. A local operator with registered drones and a registered, insured pilot can fly for you and handle the approval. Our guide to [hiring a pilot or flying your own](/blog/hire-a-drone-pilot-or-fly-your-own-in-sri-lanka) compares the two routes, and [bringing a drone to Sri Lanka](/blog/bringing-a-drone-to-sri-lanka) covers the airport side.",
    },
  ],
  faqs: [
    {
      q: "Do I need a licence to fly a drone in Sri Lanka?",
      a: "Yes, you need a pilot certificate, which CAASL calls the Flyer ID. You also need the drone registered with CAASL, insurance if the drone is heavier than 250 g, and flight approval for each flight. Visitors follow the same rules as residents.",
    },
    {
      q: "How much does a drone licence cost in Sri Lanka?",
      a: "CAASL says drone registration and the Flyer ID are issued on payment of a set fee, but its drones page does not list the amounts. Check with CAASL before you apply. Insurance is paid separately to an insurer.",
    },
    {
      q: "Is there a drone licence test in Sri Lanka, and is it online?",
      a: "Yes. For normal flights, CAASL asks for online training and an online multiple choice exam on safety, regulation, weather and flight performance. Its 2024 manual gives a pass mark of 75%.",
    },
    {
      q: "Do I need a different licence to earn money with a drone?",
      a: "CAASL has announced a pilot licence for commercial and professional work, with a theory exam, a practical test, a medical and security clearance. We found no published start date on 31 December 2026, so ask CAASL what applies to your work now.",
    },
    {
      q: "Can I fly in Sri Lanka with a drone licence from another country?",
      a: "A licence from another country does not replace the Sri Lankan Flyer ID for normal flights. CAASL may accept one for more advanced flights, but you still take its theory exam and medical.",
    },
    {
      q: "How old do I need to be to fly a drone in Sri Lanka?",
      a: "The standard says pilots must usually be over 16. Check the current age rule with CAASL if the pilot is close to the limit.",
    },
    {
      q: "Do I need these papers for a drone under 250 g?",
      a: "A drone with a camera still needs registration, a Flyer ID for the pilot and flight approval, even under 250 g. Only the insurance rule starts above 250 g.",
    },
    {
      q: "Where do I apply for each paper?",
      a: "Flight approval goes through the CAASL Drone Flight Approval Portal. Registration also goes through the portal, and CAASL lists a paper form on its drones page. For the Flyer ID, follow the training and exam route on the CAASL website.",
    },
  ],
  related: [
    "drone-registration-and-flyer-id-in-sri-lanka",
    "drone-insurance-in-sri-lanka",
    "drone-permit-cost-in-sri-lanka",
  ],
  ctaMessage: "Hi! I'd like drone filming in Sri Lanka without arranging the papers myself. My dates and places are: ",
};
