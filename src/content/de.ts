// ============================================================
// WEBSITE-TEXTE AUF DEUTSCH
//
// Gleiche Struktur und Schlüssel wie `en.ts` (Parität wird von
// `src/test/i18n.test.ts` geprüft). Offizielle Fakten — S/ 90, S/ 6,
// Abfahrt 5:30–5:45 Uhr, Rückkehr ~13:00 Uhr, Stornierung <24 h und
// vollständige Vorauszahlung — müssen identisch bleiben.
// ============================================================

import { images } from "./images";
import type { TourContent } from "./en";

export const de: TourContent = {
  brand: {
    name: "SALINAS 4x4 EXPERIENCE",
    by: "von Lonko Hostal",
    tourName: "Salinas — Frühstück mit Lamas und Alpakas",
    logoAlt: "Lonko-Hostal-Logo",
  },
  meta: {
    title: "Salinas 4x4 Experience — 4x4-Tour zur Salinas-Salzlagune ab Arequipa",
    description:
      "Morgendliche 4x4-Tour von Arequipa zur Laguna de Salinas: Frühstück mit Lamas und Alpakas, andine Flamingos und der Aussichtspunkt Caccahuasi. S/ 90 pro Person.",
  },
  nav: {
    journey: "Die Route",
    landscape: "Die Landschaft",
    price: "Preis",
    faq: "FAQ",
    book: "Jetzt buchen",
    mainLabel: "Hauptnavigation",
    mobileLabel: "Mobiles Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    skipToContent: "Zum Inhalt springen",
    languageLabel: "Sprache",
  },
  hero: {
    slides: [
      {
        label: "AREQUIPA · PERU",
        headline: "Ein Morgen jenseits des Alltäglichen",
        subheadline:
          "Eine 4x4-Reise zu den Salzseen, andiner Tierwelt und einem Frühstück umgeben von Lamas und Alpakas.",
        alt: "Die Salinas-Salzlagune, eingerahmt von andinen Vulkanen bei Sonnenaufgang",
        image: images.heroSalar,
      },
      {
        label: "AREQUIPA · PERU",
        headline: "Aufwachen über dem Alltäglichen",
        subheadline:
          "Sonnenaufgang über der Lagune von Salinas, Flamingos auf dem Wasser und ein lokales Frühstück in Gesellschaft von Lamas und Alpakas.",
        alt: "Ein 4x4 auf einer offenen Andenstraße mit schneebedeckten Vulkanen am Horizont",
        image: images.heroRoadVolcanoes,
      },
    ],
    price: "S/ 90 pro Person",
    priceNote: "Frühstück und Laguneneintritt sind separat zu zahlen",
    ctaPrimary: "Erlebe dein Abenteuer",
    ctaSecondary: "Die Route entdecken",
    scrollHint: "Scrollen zum Entdecken",
    pauseSlideshow: "Diashow pausieren",
    playSlideshow: "Diashow abspielen",
    showSlide: "Folie {current} von {total} anzeigen: {title}",
  },
  intro: {
    label: "DAS ERLEBNIS",
    title: "Bevor die Stadt erwacht, warten die Anden bereits.",
    paragraphs: [
      "Lange vor Sonnenaufgang lassen wir Arequipa hinter uns und steigen in die hohen Anden des Reservats Salinas y Aguada Blanca. Die Straße öffnet sich zu einer der außergewöhnlichsten Landschaften Südperus: eine riesige weiße Salzlagune, eingerahmt von Vulkanen.",
      "Das ist mehr als ein Transfer — es ist ein Morgen für die Sinne. Ein lokales Frühstück umgeben von Lamas und Alpakas, die Stille des Salars, Flamingos, die im flachen Wasser fressen, und ein Aussichtspunkt mit Blick auf Pichu Pichu, Misti und Ubinas.",
      "Gegen 13:00 Uhr sind wir zurück in Arequipa, bevor der Wind des Altiplano auffrischt.",
    ],
    stats: [
      { value: "4.300 m+", label: "Höhe an der Lagune" },
      { value: "2 h 30", label: "Panoramafahrt, pro Strecke" },
      { value: "S/ 90", label: "Pro Person" },
    ],
    image: images.truckSaltFlat,
    imageCaption: "Unser 4x4 auf dem weißen Salar von Salinas",
  },
  highlights: {
    label: "HÖHEPUNKTE",
    title: "Vier Momente, die du nicht vergisst",
    items: [
      {
        title: "Frühstück mit Lamas und Alpakas",
        text: "Ein lokales Frühstück in natürlicher andiner Umgebung, mit der Möglichkeit, die Tiere zu füttern und einen ruhigen Morgen mit ihnen zu verbringen. Das Essen wird vor Ort separat bezahlt.",
        image: images.llamaBreakfast,
      },
      {
        title: "Erkundung der Lagune von Salinas",
        text: "Spaziere am Ufer der Salzlagune und fotografiere die endlose weiße Weite des Salars, eine der eindrucksvollsten Landschaften der Anden.",
        image: images.lagoonMirrorPortrait,
      },
      {
        title: "Flamingos beobachten",
        text: "Bis zu drei Arten — James-, Anden- und Chileflamingos — besuchen die Lagune. Ihre Anwesenheit ist nie garantiert: Es ist Natur, keine Show.",
        image: images.flamingosLagoon,
      },
      {
        title: "Aussichtspunkt Caccahuasi",
        text: "Ein Panoramastopp über dem Salar und der andinen Vulkanlandschaft mit Blick auf Pichu Pichu, Misti und Ubinas am Horizont.",
        image: images.llamaHerdSalar,
      },
    ],
  },
  journey: {
    label: "DIE ROUTE",
    title: "Ein Morgen, von der Dunkelheit der Stadt ins weiße Licht",
    intro:
      "Ungefährer Zeitplan. Abholpunkt und genaue Uhrzeit jedes Stopps sind noch zu bestätigen — wir bestätigen alles bei der Buchung.",
    tbc: "Noch zu bestätigen",
    image: images.feedingLlamas,
    imageCaption: "Lamas füttern am Frühstücksstopp",
    steps: [
      {
        time: "5:30 – 5:45 Uhr (ca.)",
        title: "Abfahrt in Arequipa",
        text: "Frühe Abholung in einem Touristen-4x4 und panoramische Auffahrt in die hohen Anden.",
      },
      {
        time: "Noch zu bestätigen",
        title: "Frühstück mit Lamas und Alpakas",
        text: "Ein Frühstücksstopp in natürlicher Umgebung, umgeben von Tieren. Separat zu zahlen.",
      },
      {
        time: "Noch zu bestätigen",
        title: "Erkundung der Lagune von Salinas",
        text: "Spaziere am Ufer der Salzlagune und genieße die weiße Landschaft auf über 4.300 m.",
      },
      {
        time: "Noch zu bestätigen",
        title: "Flamingos beobachten",
        text: "Suche James-, Anden- und Chileflamingos, die im flachen Wasser fressen.",
      },
      {
        time: "Noch zu bestätigen",
        title: "Aussichtspunkt Caccahuasi",
        text: "Panoramablick auf den Salar und die Vulkane Pichu Pichu, Misti und Ubinas.",
      },
      {
        time: "~13:00 Uhr (ca.)",
        title: "Rückkehr nach Arequipa",
        text: "Zurück in der Stadt, bevor der Altiplano-Wind stärker wird. Die Fahrt dauert je Strecke etwa 2 h 30.",
      },
    ],
  },
  landscape: {
    label: "DIE LANDSCHAFT",
    title: "Eine weiße Welt über den Wolken",
    paragraphs: [
      "Die Laguna de Salinas liegt hoch auf dem andinen Altiplano; ihre weiße Salzkruste reicht bis zum Horizont und verändert sich mit den Jahreszeiten: spiegelglattes Wasser in den feuchten Monaten, rissige Salzstrukturen in den trockenen.",
      "Vom Aussichtspunkt Caccahuasi öffnet sich der gesamte Salar unter dir, mit der vulkanischen Silhouette von Pichu Pichu, Misti und Ubinas, die über das Reservat wachen.",
    ],
    facts: [
      "Über 4.300 Meter über dem Meeresspiegel",
      "Vulkane am Horizont: Pichu Pichu, Misti und Ubinas",
      "Andenflamingos und Vogelwelt des Altiplano",
      "Salare, die sich mit jeder Jahreszeit verändern",
    ],
    image: images.saltMirrorGroup,
    imageCaption: "Der Salzspiegel von Salinas mit Spiegelung der Anden",
  },
  pricing: {
    label: "PREIS UND INKLUSIVE",
    title: "Klare Preise, keine Überraschungen",
    price: "S/ 90",
    priceUnit: "pro Person",
    usdNote:
      "Die Preise sind in peruanischen Soles. Dollar-Gegenwert sowie Preise für Kinder, Gruppen oder private Touren sind noch zu bestätigen — frag einfach bei der Buchung.",
    includedTitle: "Inklusive",
    included: ["Touristischer Transport (4x4)", "Professioneller Reiseführer"],
    notIncludedTitle: "Nicht inklusive",
    notIncluded: [
      { text: "Frühstück", note: "separat zu zahlen — Preis noch zu bestätigen" },
      { text: "Laguneneintritt", note: "S/ 6 pro Person" },
      { text: "Eintritt zu den Thermalquellen", note: "Preis noch zu bestätigen" },
    ],
    paymentsTitle: "Zahlungsmethoden",
    payments:
      "Alle Zahlungsmethoden werden akzeptiert. Die genaue Zahlungsart bestätigen wir bei der Buchung.",
    cta: "Jetzt buchen",
  },
  booking: {
    label: "BUCHUNG",
    title: "Buche direkt über WhatsApp",
    whatsappMessage:
      "Hallo! Ich möchte die Tour SALINAS 4x4 EXPERIENCE buchen (Salinas — Frühstück mit Lamas und Alpakas).",
    steps: [
      {
        title: "1 · Schreib uns",
        text: "Sende uns eine WhatsApp-Nachricht, um die Verfügbarkeit für dein Datum zu prüfen.",
      },
      {
        title: "2 · Zahle den Gesamtbetrag",
        text: "Für die Bestätigung deiner Buchung ist die vollständige Vorauszahlung erforderlich.",
      },
      {
        title: "3 · Erhalte die Bestätigung",
        text: "Deine Buchung ist bestätigt, sobald die Zahlung eingegangen ist.",
      },
    ],
    policyTitle: "Stornierungsbedingungen",
    policy:
      "Buchungen, die weniger als 24 Stunden vorher storniert werden, sind nicht erstattungsfähig.",
    policyNote: "Kurzfristige Stornierungen und Nichterscheinen sind nicht erstattungsfähig.",
    infoTitle: "Gut zu wissen",
    info: [
      "Betriebstage und minimale/maximale Gruppengröße: noch zu bestätigen.",
      "Abholpunkt in Arequipa: noch zu bestätigen.",
      "Frühstück und Eintritte werden während der Tour separat bezahlt.",
    ],
    cta: "Über WhatsApp buchen",
    ctaPending: "WhatsApp-Buchung bald verfügbar",
    pendingNote:
      "Unsere WhatsApp-Buchungslinie wird gerade eingerichtet und ist hier bald verfügbar.",
  },
  tips: {
    label: "WICHTIGE TIPPS",
    title: "Bereite dich auf die hohen Anden vor",
    items: [
      {
        title: "Höhe",
        points: [
          "Arequipa liegt auf etwa 2.300 m; die Lagune steigt auf über 4.300 m.",
          "Nimm dir ein oder zwei Tage in Arequipa zur Akklimatisierung vor der Tour.",
          "Trinke ausreichend, geh es langsam an und konsultiere bei Bedarf eine medizinische Fachkraft zur Vorbeugung von Höhenkrankheit.",
          "Coca-Tee oder Medikamente können helfen, aber nichts garantiert, dass du keine Höhenkrankheit bekommst.",
        ],
      },
      {
        title: "Kleidung",
        points: [
          "Zieh mehrere warme Schichten an.",
          "Morgens kann es im Altiplano unter null Grad sein.",
          "Trage bequeme, geschlossene Schuhe.",
          "Eine winddichte Jacke hilft, sobald die Sonne aufgeht und der Wind zunimmt.",
        ],
      },
      {
        title: "Sonnenschutz",
        points: [
          "Sonnencreme mit hohem LSF — die Andensonne ist in der Höhe intensiv.",
          "Lippenpflege mit Sonnenschutz.",
          "Polarisierte Sonnenbrille.",
          "Ein Hut oder eine Kappe für den offenen Salar.",
        ],
      },
    ],
    disclaimer:
      "Diese Tipps sind allgemeine Hinweise und ersetzen keine professionelle medizinische Beratung.",
  },
  faq: {
    label: "FAQ",
    title: "Häufige Fragen",
    items: [
      {
        q: "Wie viel kostet die Salinas-Tour?",
        a: "S/ 90 pro Person, plus Laguneneintritt von S/ 6 pro Person. Das Frühstück wird vor Ort separat bezahlt. Dollar-Gegenwert und Preise für Kinder, Gruppen oder private Touren sind noch zu bestätigen.",
      },
      {
        q: "Was ist im Preis enthalten?",
        a: "Touristischer Transport im 4x4 und ein professioneller Reiseführer. Alles andere — Frühstück, Laguneneintritt (S/ 6) und Eintritt zu den Thermalquellen — wird separat bezahlt.",
      },
      {
        q: "Ist das Frühstück inklusive?",
        a: "Nein. Das Erlebnis umfasst den Frühstücksstopp umgeben von Lamas und Alpakas, aber das Essen wird separat bezahlt. Der Frühstückspreis ist noch zu bestätigen.",
      },
      {
        q: "Wann beginnt die Tour?",
        a: "Die Abfahrt in Arequipa ist zwischen 5:30 und 5:45 Uhr (ca.). Wir sind gegen 13:00 Uhr zurück in der Stadt.",
      },
      {
        q: "Was soll ich anziehen?",
        a: "Mehrere warme Schichten — morgens kann es im Altiplano unter null Grad sein —, bequeme Schuhe, Sonnencreme, Lippenpflege und polarisierte Sonnenbrille.",
      },
      {
        q: "Kann ich Flamingos sehen?",
        a: "Bis zu drei Arten besuchen die Lagune: James-, Anden- und Chileflamingos. Sie zu sehen ist nie garantiert — es sind wilde Vögel.",
      },
      {
        q: "Ist die Tour für höhenempfindliche Menschen geeignet?",
        a: "Die Lagune liegt über 4.300 m, die Höhe ist also ein echter Faktor. Wir empfehlen, sich zuerst in Arequipa zu akklimatisieren und vor der Tour eine medizinische Fachkraft zu konsultieren, wenn du empfindlich auf Höhe reagierst.",
      },
      {
        q: "Sind die Thermalquellen inklusive?",
        a: "Nein. Der Eintritt zu den Thermalquellen wird separat bezahlt und der Preis ist noch zu bestätigen.",
      },
      {
        q: "Wie bestätige ich meine Buchung?",
        a: "Buchungen erfolgen über WhatsApp und werden mit vollständiger Vorauszahlung bestätigt. Sobald die Zahlung eingegangen ist, ist dein Platz bestätigt.",
      },
      {
        q: "Wie sind die Stornierungsbedingungen?",
        a: "Buchungen, die weniger als 24 Stunden vorher storniert werden, sind nicht erstattungsfähig. Kurzfristige Stornierungen und Nichterscheinen sind nicht erstattungsfähig.",
      },
    ],
  },
  finalCta: {
    title: "Dein nächstes Andenabenteuer beginnt vor Sonnenaufgang.",
    text: "Salinas — Frühstück mit Lamas und Alpakas · S/ 90 pro Person",
    cta: "Erlebe dein Abenteuer",
    image: images.travelersTruck,
    imageCaption: "Reisende feiern auf dem 4x4 im Salar",
  },
  footer: {
    tagline:
      "Eine 4x4-Morgentour von Arequipa zur Salzlagune von Salinas, mit Lamas, Alpakas und Flamingos.",
    navTitle: "Entdecken",
    contactTitle: "Kontakt",
    contactWhatsapp: "WhatsApp",
    contactPending: "WhatsApp, E-Mail und Telefon — bald verfügbar.",
    legalTitle: "Buchungsbedingungen",
    legal:
      "Vollständige Vorauszahlung. Bestätigt nach Zahlungseingang. Stornierungen unter 24 Stunden sind nicht erstattungsfähig.",
    rights: "Alle Rechte vorbehalten.",
    creditLine: "Alle Fotografien auf dieser Seite sind Originalaufnahmen unserer Touren.",
  },
};
