import type { BlogPost } from "@/lib/blog";

export const insurance: BlogPost = {
  slug: "drone-insurance-in-sri-lanka",
  title: "Drone insurance in Sri Lanka: the 250 g rule and what to ask",
  seoTitle: "Drone Insurance in Sri Lanka: The 250 g Rule",
  description:
    "Drone insurance in Sri Lanka: which drones need public liability cover, where CAASL lists the minimum by weight and what to ask an insurer.",
  excerpt:
    "Any drone of 250 g or more needs public liability insurance in Sri Lanka. Here is what that means and how to check your cover.",
  category: "Rules",
  published: "2026-11-09",
  updated: "2026-12-24",
  cover: "kalpitiya-sand-islands",
  keywords: [
    "drone insurance Sri Lanka",
    "public liability drone Sri Lanka",
    "CAASL drone insurance",
    "drone 250 g rule Sri Lanka",
  ],
  intro: [
    "Insurance is the part of drone rules that people skip, until something goes wrong. In Sri Lanka it is also part of the rules, not only a good idea.",
    "This guide explains the 250 g rule, what public liability insurance covers, and what to ask when you buy a policy or hire a pilot. It follows the current CAASL standard. Confirm the details on the CAASL website, because the rules and the table of cover can change.",
  ],
  blocks: [
    { type: "h2", id: "rule", text: "The 250 g rule" },
    {
      type: "p",
      text: "Any drone of 250 g or more needs valid public liability insurance. CAASL lists the minimum cover by drone weight on its [drones page](https://www.caa.lk/en/drones). Look up your drone's weight in that table before you buy a policy, so the cover matches what CAASL asks for.",
    },
    {
      type: "p",
      text: "The registration rule is different. A drone with a camera must be registered with CAASL even if it weighs less than 250 g, but the insurance rule starts at 250 g. Our guide to [drone registration and the Flyer ID](/blog/drone-registration-and-flyer-id-in-sri-lanka) covers registration, and [do you need a drone licence in Sri Lanka](/blog/do-you-need-a-drone-licence-in-sri-lanka) puts every paper in one list.",
    },

    { type: "h2", id: "table", text: "How much cover CAASL asks for" },
    {
      type: "p",
      text: "The CAASL drones page, which we read in December 2026, gives a minimum third party liability cover for each weight band. The cover is the amount the policy must pay out up to for injury or damage to others. It is not the price of the policy, and CAASL does not publish premiums.",
    },
    {
      type: "table",
      caption: "Minimum third party liability cover on the CAASL drones page, in Sri Lankan rupees.",
      head: ["Weight of the drone", "Minimum cover", "Example from the DJI range"],
      rows: [
        ["0.25 kg or below", "Not required", "Mini 4K at 246 g"],
        ["Above 0.25 kg up to 0.9 kg", "LKR 100,000", "Air 3S at 724 g"],
        ["Above 0.9 kg up to 4 kg", "LKR 400,000", "Mavic 3 Pro at 958 g"],
        ["Above 4 kg up to 15 kg", "LKR 1,500,000", "Large camera and survey drones"],
        ["Above 15 kg up to 25 kg", "LKR 2,500,000", "Heavy lift drones"],
        ["Above 25 kg", "LKR 2,500,000 plus LKR 100,000 for each extra kg", "Heavy lift drones"],
      ],
    },
    {
      type: "p",
      text: "The standard words the insurance rule as 250 g or more, while the CAASL table lists 0.25 kg or below as not required. The two differ only for a drone that weighs exactly 250 g, and none of the drones on our comparison pages does. The table works on maximum take off weight, which can be higher than the weight DJI lists once you fit a bigger battery. Six small DJI drones pass 250 g with the larger Plus battery, so ask your insurer which weight they use. Our guide to [DJI drone names](/blog/dji-drone-names-explained) lists them.",
    },

    {
      type: "p",
      text: "To see which row your drone falls in, look at the weight column in our [DJI drone price list](/shop), which shows the minimum cover for each model. An upgrade can change the row. The Mavic 2 Pro weighs 907 g and needs LKR 400,000 of cover, while the Air 3S at 724 g needs LKR 100,000. See [Mavic 2 Pro vs Air 3S](/compare/dji-mavic-2-pro-vs-dji-air-3s) for the rest of the differences.",
    },

    { type: "h2", id: "what", text: "What public liability cover means" },
    {
      type: "p",
      text: "Public liability, also called third party insurance, pays for injury or damage that your drone causes to other people or their property. It does not repair your own drone, and it does not cover a lost one. If a drone falls on a car or a person, this is the cover that responds.",
    },
    { type: "photo", id: "kalpitiya-sand-islands", caption: "Sand islands off Kalpitiya. Boats and kitesurfers share the water here, which is why cover for other people matters." },

    { type: "h2", id: "accident", text: "What happens after an accident" },
    {
      type: "p",
      text: "If your drone is in an accident that hurts someone or damages property, the standard asks you to report it to the nearest police station, and to CAASL within 24 hours. Insurance and a quick report go together. Keep your approval, your registration and your policy with you when you fly, so you can show them.",
    },

    { type: "h2", id: "mini", text: "A note on small drones" },
    {
      type: "p",
      text: "The DJI Mini 2 weighs 249 g. By the 250 g line as the standard states it, that is under the insurance rule, but the drone still needs registration and a flight approval. Do not treat the line as a reason to fly carelessly. A 249 g drone can still hurt a person. If you fly a small drone, check the current weight rules with CAASL before you travel.",
    },

    {
      type: "p",
      text: "If your drone is close to the line, read [what changes under 250 g](/blog/flying-a-drone-under-250g-in-sri-lanka). A larger battery is enough to move a Mini over it.",
    },

    { type: "h2", id: "ask-an-insurer", text: "Questions to ask an insurer" },
    {
      type: "ul",
      items: [
        "Does the policy cover drone flights in Sri Lanka, and not only in my home country?",
        "Does it meet the minimum cover CAASL lists for my drone's weight?",
        "Does it cover commercial flights, or only personal flights?",
        "Does it cover me as a visitor, with a foreign address?",
        "Can you send the policy in writing, so I can show it to CAASL if asked?",
      ],
    },
    {
      type: "p",
      text: "Do not assume your travel policy or home policy covers a drone. Many policies exclude drones, so ask in writing before you fly.",
    },

    {
      type: "p",
      text: "Insurance is only one part of the bill. Our guide to [what a drone permit costs in Sri Lanka](/blog/drone-permit-cost-in-sri-lanka) covers the rest.",
    },

    { type: "h2", id: "pilot", text: "If you hire a pilot" },
    {
      type: "p",
      text: "A pilot who flies for you should carry insurance for their drones and say so. Ask to see it. We fly registered drones with insured pilots, and the plan we send before you book says who is the operator and who applies for the approval. For the wider list of questions, read [how much drone videography costs in Sri Lanka](/blog/drone-videography-cost-in-sri-lanka).",
    },
    {
      type: "p",
      text: "If you would rather not arrange insurance and registration for a short trip, see [hiring a pilot or flying your own](/blog/hire-a-drone-pilot-or-fly-your-own-in-sri-lanka).",
    },
  ],
  faqs: [
    {
      q: "Do I need insurance to fly a drone in Sri Lanka?",
      a: "Any drone of 250 g or more needs valid public liability insurance. CAASL lists the minimum cover by weight on its drones page.",
    },
    {
      q: "How much drone insurance cover does Sri Lanka ask for?",
      a: "CAASL lists the minimum third party cover by weight. A drone above 0.25 kg and up to 0.9 kg needs LKR 100,000 of cover, and one above 0.9 kg and up to 4 kg needs LKR 400,000. Drones of 0.25 kg or below are listed as not required. The cover is not the price of the policy.",
    },
    {
      q: "How much does drone insurance cost in Sri Lanka?",
      a: "CAASL does not publish premiums, and we do not quote one we cannot check. The premium depends on the insurer, the drone and the type of flying, so ask for a written quote that names the CAASL minimum cover for your drone's weight.",
    },
    {
      q: "What is public liability insurance for a drone?",
      a: "It pays for injury or damage your drone causes to other people or their property. It does not pay to repair or replace your own drone.",
    },
    {
      q: "Does my travel insurance cover a drone?",
      a: "Do not assume it does. Many policies exclude drones. Ask the insurer in writing whether it covers drone flights in Sri Lanka and meets the CAASL minimum.",
    },
    {
      q: "What do I do if my drone hurts someone or damages property?",
      a: "Report it to the nearest police station, and to CAASL within 24 hours, as the standard requires. Tell your insurer too.",
    },
  ],
  related: ["drone-registration-and-flyer-id-in-sri-lanka", "hire-a-drone-pilot-or-fly-your-own-in-sri-lanka", "what-happens-if-you-fly-a-drone-without-approval-in-sri-lanka"],
  ctaMessage: "Hi! I'd like a drone pilot with insurance for my trip to Sri Lanka. My dates and places are: ",
};
