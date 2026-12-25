/**
 * Written advice for the comparisons people search for most, keyed by the pair in URL order.
 *
 * `answer` sits under the verdict at the top of the page and answers the search in a few plain
 * sentences. `body` is the "keep it or change it" section further down, in the blog markup:
 * [text](/path) and **bold**.
 *
 * Every number comes from src/lib/compare-data.ts (DJI's own figures). tests/compare-notes.test.mjs
 * fails when a number here is not a number one of the two drones really has, so a spec change
 * cannot leave an old figure behind. No prices here: they live in src/lib/shop.ts.
 *
 * The Lito X1 vs Flip page has no note on purpose until its title test is read on 10 January 2027.
 */
export type CompareNote = {
  /** Left out when the answer is built from live shop prices in src/lib/short-answers.ts. */
  answer?: string;
  title: string;
  body: string[];
  /** YYYY-MM-DD, the day the text last changed. Feeds the sitemap. */
  updated: string;
};

const ADDED = "2026-12-24";
/** The day the Lito 1 and the Lito X1 joined the shop. */
const LITO_IN_SHOP = "2026-12-25";

export const COMPARE_NOTES: Record<string, CompareNote> = {
  "dji-air-2s-vs-dji-air-3s": {
    answer:
      "The Air 3S is the better drone, but both have a 1 inch main sensor, so the gap in wide daylight shots is smaller than you may expect. What the Air 3S adds is 14 more minutes in the air, a second camera with a 70 mm zoom, 4K at up to 120 fps and obstacle sensors on every side.",
    title: "Should you move from the Air 2S to the Air 3S?",
    body: [
      "**Keep the Air 2S** if you mostly film wide landscapes in good light and your batteries still hold their charge. It records 5.4K, a bigger picture than the 4K of the Air 3S, and it is 129 g lighter in your bag.",
      "**Move to the Air 3S** if you film people, boats or buildings from a distance, because the zoom camera lets you stay further back. It also makes sense near trees, since the Air 2S has no sensors at the sides, and on the coast, where the Air 3S is rated for 12 m/s of wind against 10.7 m/s.",
      "DJI no longer makes the Air 2S, so check the age of the batteries on any one you are offered. If the Air 3S is more drone than you need, read [Air 3S vs Air 3](/compare/dji-air-3s-vs-dji-air-3) as well. The Air 3 has the same 70 mm zoom and flies for just as long.",
    ],
    updated: ADDED,
  },
  "dji-mavic-2-pro-vs-dji-air-3s": {
    answer:
      "The Air 3S beats the Mavic 2 Pro in every area we score. Both have a 1 inch main sensor, but the Air 3S films 4K at up to 120 fps where the Mavic 2 Pro stops at 30, flies for 45 minutes against 31, adds a 70 mm zoom camera and weighs 183 g less.",
    title: "Should you move from the Mavic 2 Pro to the Air 3S?",
    body: [
      "**Keep the Mavic 2 Pro** if you like its Hasselblad camera and take your time over each shot. Its lens closes down from f/2.8 to f/11, which the Air 3S cannot do, so bright beach light is easier to handle without an ND filter.",
      "**Move to the Air 3S** if you want slow motion in 4K, film when the sun is low, or have tired batteries. The Mavic 2 Pro came out in 2018 and DJI has stopped making it, so good batteries get harder to find.",
      "There is one more difference in Sri Lanka. The Civil Aviation Authority (CAASL) sets the minimum insurance cover by weight, with a line at 900 g. The Mavic 2 Pro weighs 907 g, so it needs cover of LKR 400,000. The Air 3S, at 724 g, needs LKR 100,000. Read [how drone insurance works here](/blog/drone-insurance-in-sri-lanka).",
    ],
    updated: ADDED,
  },
  "dji-mavic-air-2-vs-dji-air-3": {
    answer:
      "The Air 3 is better by a wide margin: a sensor with 2.4 times the area, a second camera with a 70 mm zoom, 10 bit colour, obstacle sensors on every side and 46 minutes in the air against 34. The Mavic Air 2 is lighter, smaller when folded and a little ahead in 1080p slow motion.",
    title: "Should you move from the Mavic Air 2 to the Air 3?",
    body: [
      "**Keep the Mavic Air 2** if you film for yourself in daylight and share on a phone. It records 4K at up to 60 fps, which is plenty for that, and it saves you 150 g on a walk.",
      "**Move to the Air 3** if you edit your colours, because the Mavic Air 2 records 8 bit video with no flat profile. Move too if you film near trees or buildings. The Mavic Air 2 sees in front, behind and below, and the Air 3 sees in every direction.",
      "DJI has stopped making both. If you are buying now, compare the [Air 3S with the Air 3](/compare/dji-air-3s-vs-dji-air-3) before you choose. The Air 3S has a bigger main sensor and a laser sensor for low light.",
    ],
    updated: ADDED,
  },
  "dji-air-2s-vs-dji-mini-4-pro": {
    answer:
      "For most people the Mini 4 Pro is the better buy. It weighs under 249 g against 595 g, sees obstacles in every direction and films 4K at up to 100 fps. The Air 2S has the bigger sensor, 1 inch against 1/1.3 inch, and records 5.4K, so it still makes sense for wide landscape work.",
    title: "Which one should you buy, the Air 2S or the Mini 4 Pro?",
    body: [
      "**Choose the Air 2S** if you want the bigger sensor and room to crop, and you do not mind the weight. It is also the faster of the two, with a top speed of 19 m/s against 16 m/s.",
      "**Choose the Mini 4 Pro** if you travel light, film people, or like to shoot when the sun is low. Its f/1.7 lens lets in 2.7 times the light of the f/2.8 lens on the Air 2S, which makes up for much of the difference in sensor size.",
      "The weight matters in Sri Lanka. A drone of 250 g or more needs liability insurance here, so the Air 2S needs it and the Mini 4 Pro, with its standard battery, does not. Both must be registered. Read [what changes under 250 g](/blog/flying-a-drone-under-250g-in-sri-lanka).",
    ],
    updated: ADDED,
  },
  "dji-lito-x1-vs-dji-mini-4-pro": {
    answer:
      "These two are close. They have the same size of sensor, the same f/1.7 lens, the same 4K at up to 100 fps and obstacle sensors on every side. The Lito X1 is newer and adds a laser sensor for low light, 42 GB of storage and a little more flight time. The Mini 4 Pro has the longer signal range, 20 km against 15 km.",
    title: "Is the Lito X1 worth it over the Mini 4 Pro?",
    body: [
      "**If you own a Mini 4 Pro**, stay with it. The sensor size and the lens match, so your video should look much the same, and 2 more minutes in the air will not change your day.",
      "**If you are buying your first drone of this size**, look at the Lito X1 first. The 42 GB inside means a forgotten memory card does not end the shoot, and the laser sensor at the front keeps seeing obstacles when the light drops.",
      "Both have a listed price in our shop, so you can see the gap in rupees. Look at the kits for the [Lito X1](/shop/dji-lito-x1) and the [Mini 4 Pro](/shop/dji-mini-4-pro).",
    ],
    updated: LITO_IN_SHOP,
  },
  "dji-lito-x1-vs-dji-mini-5-pro": {
    answer:
      "The Mini 5 Pro is the better drone. Its 1 inch sensor has 1.6 times the area of the one in the Lito X1, it films 4K at up to 120 fps, and it handles more wind, 12 m/s against 10.7 m/s. The Lito X1 matches it on flight time, storage and obstacle sensors.",
    title: "Which one should you buy, the Lito X1 or the Mini 5 Pro?",
    body: [
      "**Choose the Mini 5 Pro** if you film early and late in the day, get paid for your footage, or fly on the coast. The bigger sensor keeps low light cleaner, and the stronger wind rating means fewer flights called off.",
      "**Choose the Lito X1** if you film in daylight for family and social media. You still get a 1/1.3 inch sensor, 10 bit colour and a flat profile for editing.",
      "Watch the scale. The Mini 5 Pro weighs 249.9 g, just under the 250 g line where insurance starts in Sri Lanka. The Plus battery takes either drone to 250 g or more, and then you need cover. Read [what changes under 250 g](/blog/flying-a-drone-under-250g-in-sri-lanka).",
    ],
    updated: ADDED,
  },
  "dji-mini-se-vs-dji-mini-2": {
    answer:
      "The Mini 2 is better, and nothing on the Mini SE beats it. The Mini 2 records 4K where the Mini SE stops at 2.7K, saves RAW photos and has a stronger video link, with a range of 10 km against 4 km. They share the same body, weight and sensor size, so they are equally easy to carry.",
    title: "Is a Mini SE still worth buying?",
    body: [
      "**Buy the Mini SE** only if the price is well below a Mini 2 and you want short holiday clips. 2.7K looks fine on a phone.",
      "**Buy the Mini 2** if you want to edit or crop. 4K gives you more room, and RAW photos let you bring back detail in a bright sky.",
      "The video link is the difference you feel in the air. The Mini SE uses WiFi, and the Mini 2 uses OcuSync 2.0, which holds the picture better near walls and trees. DJI no longer makes either drone, so look at [Mini 2 vs Mini 4K](/compare/dji-mini-2-vs-dji-mini-4k) too. The Mini 4K is still made and has a listed price in [our shop](/shop/dji-mini-4k).",
    ],
    updated: ADDED,
  },
  "dji-mini-4k-vs-dji-mini-2-se": {
    answer:
      "The only real difference is the video. The Mini 4K records 4K at 30 fps and 100 Mbps, and the Mini 2 SE stops at 2.7K and 40 Mbps. Weight, size, flight time, wind rating, signal range and sensor size are the same.",
    title: "Which should you buy, the Mini 4K or the Mini 2 SE?",
    body: [
      "**Buy the Mini 4K** in most cases. You may watch on a phone today, but 4K lets you crop, straighten a crooked horizon and still keep a sharp picture.",
      "**Buy the Mini 2 SE** if you find it for clearly less and only share short clips.",
      "Neither drone sees obstacles in front of it. The only sensors point down, for landing, so stay well away from trees and wires until you know the controls.",
    ],
    updated: ADDED,
  },
  "dji-lito-1-vs-dji-mini-4k": {
    answer:
      "The Lito 1 is the better first drone. It sees obstacles in every direction, while the Mini 4K only has a sensor below for landing. It also films 4K at up to 100 fps against 30, takes 48 MP photos against 12 MP and stays up 5 minutes longer. The Mini 4K is smaller when folded.",
    title: "Which is the better first drone?",
    body: [
      "**Choose the Lito 1** if you worry about crashing. Sensors on every side do not make a crash impossible, but they help with a typical beginner mistake, flying backwards into a tree.",
      "**Choose the Mini 4K** if price comes first. 4K at 30 fps is enough for travel clips. Both have a listed price in our shop, so check the [Lito 1](/shop/dji-lito-1) and the [Mini 4K](/shop/dji-mini-4k) before you decide.",
      "Both weigh under 250 g, so neither needs insurance in Sri Lanka with the standard battery. You still have to register the drone and yourself with the Civil Aviation Authority. See [which papers you need](/blog/do-you-need-a-drone-licence-in-sri-lanka).",
    ],
    updated: LITO_IN_SHOP,
  },
  "dji-lito-1-vs-dji-flip": {
    answer:
      "They are very close, so choose by how you fly. The Lito 1 sees obstacles in every direction, flies for 36 minutes against 31 and is much faster. The Flip has the better camera, a 1/1.3 inch sensor with 2.4 times the area, and covers around its propellers that make it safer close to people.",
    title: "Lito 1 or Flip: which one suits you?",
    body: [
      "**Choose the Flip** if you film yourself, your family or a small group up close. The covered propellers matter there, and the bigger sensor helps when the light drops. It also records a flat profile (D Log M) for colour work, which the Lito 1 does not have.",
      "**Choose the Lito 1** if you film places more than people. It is quicker, 18 m/s against 12 m/s, and sensors on every side help among trees and buildings.",
      "Both are rated for 10.7 m/s of wind, but the covers on the Flip catch the wind, so fly it on calmer days at the beach.",
    ],
    updated: ADDED,
  },
  "dji-mini-2-se-vs-dji-mini-2": {
    answer:
      "The Mini 2 has the better video. It records 4K at 100 Mbps, and the Mini 2 SE stops at 2.7K and 40 Mbps. The Mini 2 SE is the newer drone, released in 2023 against 2020. DJI still makes it, and it has the newer O2 video link. The body, sensor size and flight time are the same.",
    title: "Should you buy the Mini 2 or the Mini 2 SE?",
    body: [
      "**Choose the Mini 2** if video quality comes first and you find one with healthy batteries. It is no longer made, so the age of the batteries matters more than the look of the drone.",
      "**Choose the Mini 2 SE** if you want a newer drone and 2.7K is enough for you.",
      "There is a third choice. The [Mini 4K](/compare/dji-mini-4k-vs-dji-mini-2-se) has the 4K video of the Mini 2 and the newer link of the Mini 2 SE, and DJI still makes it.",
    ],
    updated: ADDED,
  },
  "dji-mini-2-vs-dji-mini-4k": {
    title: "Should you move from the Mini 2 to the Mini 4K?",
    body: [
      "**If you own a Mini 2**, keep it. The sensor size, lens, 4K frame rate, bitrate and flight time are the same, so your video will not look better.",
      "**If you are buying**, get the Mini 4K. It is still made, and it has the newer video link. A Mini 2 only makes sense when the price is clearly lower and the batteries are healthy.",
      "For a step up you can see, look at [Mini 3 vs Mini 4K](/compare/dji-mini-3-vs-dji-mini-4k). The Mini 3 has a much bigger sensor and a brighter lens.",
    ],
    updated: ADDED,
  },
  "dji-mini-3-vs-dji-mini-4k": {
    answer:
      "The Mini 3 has the better camera and the longer flight. Its 1/1.3 inch sensor has 2.6 times the area of the one in the Mini 4K, its f/1.7 lens lets in 2.7 times the light, and it flies for 38 minutes against 31. Both record 4K at 30 fps, and neither sees obstacles in front.",
    title: "Is the Mini 3 worth more than the Mini 4K?",
    body: [
      "**Choose the Mini 3** if you film at sunrise or sunset. That is when the bigger sensor and the brighter lens show.",
      "**Choose the Mini 4K** if you film in daylight and want to spend less. In bright sun the two look closer than the numbers suggest.",
      "Both have a listed price in [our shop](/shop), so you can see the gap in rupees before you decide.",
    ],
    updated: ADDED,
  },
  "dji-air-3s-vs-dji-air-3": {
    answer:
      "The Air 3S is the better choice for a new drone. Its 1 inch main sensor has 1.6 times the area of the one in the Air 3, it films 4K at up to 120 fps and it adds a laser sensor for low light. The zoom, wind rating and signal range are the same, and flight time is within a minute.",
    title: "Should you move from the Air 3 to the Air 3S?",
    body: [
      "**Keep the Air 3** if you film in daylight. The zoom is the same 70 mm, it flies for 46 minutes against 45, and its video bitrate is higher, 150 Mbps against 130 Mbps.",
      "**Move to the Air 3S** if you film early or late in the day, or want smoother slow motion in 4K. The bigger sensor makes the difference when the light drops.",
      "DJI no longer makes the Air 3. The Air 3S is a current model with a listed rupee price in [our shop](/shop/dji-air-3s).",
    ],
    updated: ADDED,
  },
  "dji-mavic-3-classic-vs-dji-air-3s": {
    answer:
      "Choose by what you film. The Mavic 3 Classic has the better main camera, a 4/3 inch sensor with 1.9 times the area, 5.1K video and a lens that closes down to f/11. The Air 3S does more jobs, with a 70 mm zoom camera, a laser sensor for low light and 171 g less to carry.",
    title: "Mavic 3 Classic or Air 3S: which one suits your work?",
    body: [
      "**Choose the Mavic 3 Classic** for landscapes and property work, where one wide shot has to look its best.",
      "**Choose the Air 3S** for travel and events, where you want to go from a wide shot to a closer one without flying nearer to people.",
      "Both sit in the same insurance band in Sri Lanka, above 250 g and up to 900 g. The Mavic 3 Classic only just gets in, at 895 g. The minimum cover for either is LKR 100,000. Read [how drone insurance works here](/blog/drone-insurance-in-sri-lanka).",
    ],
    updated: ADDED,
  },
};
