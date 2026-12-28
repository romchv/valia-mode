/**
 * Shape of every translation file. Text wrapped in **double stars** is shown in bold.
 * Placeholders in {braces} are filled in by the components.
 */
export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    day: string;
    location: string;
    travel: string;
    dress: string;
    faq: string;
    rsvp: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    sections: string;
  };
  mobileMenu: {
    tagline: string;
    date: string;
    links: { day: Hinted; location: Hinted; travel: Hinted; dress: Hinted; faq: Hinted };
    cta: string;
    replyBy: string;
    /** "{days} days to go" */
    daysToGo: string;
  };
  hero: {
    kicker: string;
    date: string;
    place: string;
    invitation: string;
    cta: string;
    photoAlt: string;
    caption: string;
  };
  countdown: {
    kicker: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    outro: string;
  };
  day: {
    kicker: string;
    title: string;
    date: string;
    schedule: { time: string; title: string; text: string }[];
    dinnerPhotoAlt: string;
  };
  about: { kicker: string; title: string; paragraphs: string[]; closing: string };
  location: {
    kicker: string;
    title: string;
    intro: string;
    photoAlt: string;
    venueLabel: string;
    addressLabel: string;
    address: string;
    parkingLabel: string;
    parking: string;
    transportLabel: string;
    transport: string;
    mapsCta: string;
    coordinates: string;
  };
  travel: {
    kicker: string;
    title: string;
    intro: string;
    fly: Card;
    seaside: Card;
    city: Card;
  };
  dress: {
    kicker: string;
    title: string;
    intro: string;
    note: string;
    paletteLabel: string;
    swatches: { champagne: string; sage: string; olive: string; lemon: string; beige: string };
  };
  rsvp: {
    kicker: string;
    title: string;
    date: string;
    intro: string;
    nameLabel: string;
    attendingLegend: string;
    accept: string;
    decline: string;
    guestsLabel: string;
    dietLabel: string;
    submit: string;
    sending: string;
    deadline: string;
    thanksTitle: string;
    thanksAccept: string;
    thanksDecline: string;
    errors: { name: string; attending: string; generic: string };
  };
  music: {
    title: string;
    text: string;
    cardLabel: string;
    cardTitle: string;
    saveTheDate: string;
    saveTheDateDate: string;
    playlistName: string;
    addSong: string;
    cta: string;
    photoAlt: string;
  };
  gifts: { kicker: string; title: string; text: string; greece: string; international: string };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  footer: {
    title: string;
    text: string;
    withLove: string;
    date: string;
    /** "{d} days · {h} h · {m} m · {s} s" */
    countdown: string;
  };
};

type Hinted = { label: string; hint: string };
type Card = { title: string; text: string };
