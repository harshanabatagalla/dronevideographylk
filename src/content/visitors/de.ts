import type { VisitorPage } from "@/lib/visitors";

export const german: VisitorPage = {
  path: "/de",
  lang: "de",
  ogLocale: "de_DE",
  name: "Deutsch",
  crumb: "Deutsch",
  title: "Drohnenvideo in Sri Lanka für Reisende",
  description:
    "Wir filmen Ihre Reise durch Sri Lanka aus der Luft und kümmern uns um die Drohnengenehmigung. Anfrage per WhatsApp, Antwort innerhalb von 24 Stunden.",
  h1: "Ihre Reise durch Sri Lanka aus der Luft",
  intro: [
    "Sie möchten Luftaufnahmen von Ihrer Reise, aber keine eigene Drohne mitbringen und keine Genehmigung beantragen? Wir fliegen für Sie. Sie genießen den Ort, wir filmen ihn von oben.",
    "Wir sitzen in Colombo und filmen auf der ganzen Insel, von der Küste bis ins Hochland. Wir schreiben auf Englisch.",
  ],
  message: "Hallo! Ich reise nach Sri Lanka und hätte gern ein Drohnenvideo. Meine Reisedaten und Orte: ",
  bookButton: "Per WhatsApp anfragen",
  sections: [
    {
      heading: "Für wen ist das?",
      list: [
        "Paare auf Hochzeitsreise oder zum Jahrestag",
        "Familien und Gruppen, die ein Video ihrer Reise möchten",
        "Reisende, die auf YouTube oder Instagram Luftaufnahmen zeigen",
        "Surfer, Wanderer und Menschen auf Rundreise, die in Bewegung gefilmt werden möchten",
      ],
    },
    {
      heading: "Was wir filmen",
      body: [
        "Meist filmen wir an Aussichtspunkten, Stränden, in Teeplantagen, an Seen und Wasserfällen. Wir filmen Sie beim Gehen, Fahren, Schwimmen oder Surfen. Ihr Hotel oder Ihre Villa filmen wir, wenn der Eigentümer einverstanden ist.",
        "Die Drohne kann Ihnen folgen, zum Beispiel am Strand oder auf einer ruhigen Straße. In Sri Lanka muss der Pilot die Drohne immer im Blick behalten. Deshalb planen wir vorher, wo er steht.",
      ],
    },
    {
      heading: "Was Sie bekommen",
      list: [
        "Ein geschnittenes Video Ihrer Reise",
        "Kurze Clips für soziale Medien",
        "Drohnenfotos, wenn Sie möchten",
        "Video in 4K, mit unserer DJI Mavic 4 Pro auch in 6K",
      ],
    },
    {
      heading: "Orte mit Sondergenehmigung",
      body: [
        "Sigiriya und andere archäologische Stätten, Nationalparks und Wildschutzgebiete brauchen zusätzlich zur normalen Drohnengenehmigung eine eigene Erlaubnis. Sie wird nicht immer erteilt. Für gesperrte Gebiete auf der offiziellen Drohnenkarte muss mindestens 14 Tage vorher eine Sicherheitsfreigabe beantragt werden.",
        "Schicken Sie uns Ihre Route früh. Wir prüfen jeden Ort und sagen Ihnen vor der Buchung, was möglich ist.",
      ],
    },
    {
      heading: "Sie möchten Ihre eigene Drohne mitbringen?",
      list: [
        "Die Drohne muss bei der Luftfahrtbehörde CAASL registriert sein, mit Kamera auch unter 250 g. Sie selbst brauchen eine Flyer ID, die man nach Onlinekurs und Theorietest bekommt.",
        "Jeder Flug braucht eine Genehmigung über das Portal der CAASL.",
        "Drohnen ab 250 g brauchen eine Haftpflichtversicherung. Die CAASL verlangt mindestens 100.000 LKR Deckung bis 0,9 kg und 400.000 LKR von 0,9 bis 4 kg.",
        "Ersatzakkus gehören ins Handgepäck.",
      ],
      link: { href: "/blog/bringing-a-drone-to-sri-lanka", label: "Alle Schritte auf Englisch" },
    },
    {
      heading: "Licht, Wetter und Preis",
      body: [
        "Drohnen fliegen nur bei Tageslicht und nicht bei Regen, Böen, Gewitter oder schlechter Sicht. Am weichsten ist das Licht zum Sonnenaufgang und in der letzten Stunde vor Sonnenuntergang.",
        "Von Mai bis September bringt der Südwestmonsun Regen an die Süd- und Westküste und ins Hochland, die Ostküste ist dann meist trockener. Von Dezember bis Februar bringt der Nordostmonsun Regen in den Norden und Osten.",
        "Einen festen Preis gibt es nicht, weil jede Aufnahme anders ist. Er hängt von der Drehzeit, dem Ort und der Anfahrt, der Drohne, den Genehmigungen und dem Schnitt ab.",
      ],
    },
  ],
  faqTitle: "Häufige Fragen",
  faqs: [
    {
      q: "Kann ich schon vor meiner Ankunft buchen?",
      a: "Ja, von zu Hause per WhatsApp oder E-Mail. Melden Sie sich früh, denn Genehmigungen werden an Werktagen bearbeitet und manche Orte brauchen mehr Zeit.",
    },
    {
      q: "Brauche ich selbst eine Genehmigung, wenn Sie mich filmen?",
      a: "Nein. Wenn wir mit unseren Drohnen fliegen, sind wir der Betreiber und kümmern uns um die Genehmigung. Für manche Orte brauchen wir zusätzlich ein Schreiben des Eigentümers oder einer Behörde.",
    },
    {
      q: "Können Sie in Sigiriya filmen?",
      a: "Sigiriya ist eine geschützte Stätte. Dafür braucht es zusätzlich zur CAASL Genehmigung die Erlaubnis der Denkmalbehörde, und sie wird nicht immer erteilt. Fragen Sie uns, bevor Sie den Tag planen.",
    },
    {
      q: "In welcher Sprache antworten Sie?",
      a: "Auf Englisch. Einfaches Englisch reicht, und eine Übersetzungs-App ist völlig in Ordnung.",
    },
  ],
  photosTitle: "Aufnahmen mit unseren Drohnen",
  ctaTitle: "Fragen Sie Ihre Aufnahme an",
  ctaText: "Schicken Sie uns Reisedaten und Orte. Wir antworten innerhalb von 24 Stunden.",
  emailLabel: "E-Mail:",
  photos: ["hiriketiya-bay", "hills-around-ella", "kalpitiya-sand-islands", "lakegala-peak-meemure"],
  updated: "2026-12-24",
};
