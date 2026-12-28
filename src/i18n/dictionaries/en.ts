import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: "Valia & Modestas · 19 September 2027 · Athens",
    description:
      "Join Valia & Modestas for their wedding on 19 September 2027 at Ktima Aeithales, near Athens, Greece.",
  },
  nav: {
    day: "The day",
    location: "Location",
    travel: "Travel",
    dress: "Dress code",
    faq: "FAQ",
    rsvp: "RSVP",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    sections: "Sections",
  },
  mobileMenu: {
    tagline: "Our Forever Begins",
    date: "19 · 09 · 2027 · Athens",
    links: {
      day: { label: "The day", hint: "Our plan for 19 September" },
      location: { label: "Location", hint: "Ktima Aeithales, Keratea" },
      travel: { label: "Travel & stay", hint: "Flights and where to sleep" },
      dress: { label: "Dress code", hint: "Mediterranean Garden Formal" },
      faq: { label: "FAQ", hint: "Everything else you might wonder" },
    },
    cta: "Kindly RSVP",
    replyBy: "Please reply by **31 March 2027**",
    daysToGo: "{days} days to go",
  },
  hero: {
    kicker: "Our Forever Begins",
    date: "19 September 2027",
    place: "Athens, Greece",
    invitation:
      "With full hearts, we invite you to join us for a celebration of love, laughter and unforgettable moments under the Greek sky.",
    cta: "Kindly RSVP",
    photoAlt: "Valia and Modestas smiling just after the proposal, Valia showing her engagement ring",
    caption: "“The ring was a little too big for the finger… but the answer was always YES.”",
  },
  countdown: {
    kicker: "Counting down to forever",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    outro: "Our special day awaits. We can’t wait to celebrate with you!",
  },
  day: {
    kicker: "A day to celebrate",
    title: "The Wedding Day",
    date: "Sunday · 19 September 2027",
    schedule: [
      { time: "17:45", title: "Guest arrival", text: "From 17:45 to 18:00 — arrive, take a moment to enjoy the garden and find your seats." },
      { time: "18:15", title: "The ceremony", text: "The moment we’ve been waiting for. Join us as we say “I do”." },
      { time: "18:45", title: "Welcome drinks & pictures with the couple", text: "Raise a glass, enjoy a few refreshments, and celebrate with us!" },
      {
        time: "19:00",
        title: "Couple photographs",
        text: "While we take a little time for photos, head over to the main garden to enjoy the games, find your seats, and have a little chat with our videographer, who’ll be capturing some special messages from our favourite people for us.",
      },
      { time: "19:30", title: "Couple entrance & a toast", text: "A few words, a few happy tears and lots of laughter." },
      { time: "19:45", title: "Dinner under the stars", text: "An evening of delicious food, beautiful company and candlelight." },
      { time: "20:30", title: "Let’s dance!", text: "The music starts and the bar opens." },
      { time: "22:00", title: "The evening continues", text: "Drinks, dancing and memories to last a lifetime." },
    ],
    dinnerPhotoAlt: "Guests dining at long tables in the garden at night, under strings of fairy lights",
  },
  about: {
    kicker: "A little about our day",
    title: "Many languages, one celebration",
    paragraphs: [
      "Our wedding will be a little different from a traditional Greek celebration! We’ll be bringing together our favourite people from all around the world, with different backgrounds, languages and stories.",
      "Instead of a traditional Greek Orthodox ceremony, we’ll be having a more relaxed, American-style ceremony where we’ll exchange our vows and celebrate our love.",
      "Some of you may already know each other, while others will be meeting for the very first time. We hope everyone feels at home, makes new friends, shares stories and enjoys being part of something special.",
    ],
    closing:
      "Most importantly, come with an open heart and get ready for a day full of love, laughter and new connections!",
  },
  location: {
    kicker: "The location",
    title: "Meet us in Athens!",
    intro:
      "We’ve chosen a special place in beautiful Athens to celebrate our wedding. Surrounded by greenery, under the glow of fairy lights and with the people we love most, we can’t wait to share this evening with you.",
    photoAlt: "The ceremony garden with its draped arch and white chairs",
    venueLabel: "Venue",
    addressLabel: "Address",
    address: "39th km Lavriou Avenue, Kouvaras, Keratea 190 03, Greece",
    parkingLabel: "Parking",
    parking: "Valet parking right outside the venue",
    transportLabel: "Transport",
    transport:
      "The venue is accessible by car. If you won’t have a car, please let us know — we’ll be happy to help arrange a taxi or shared shuttle service to make getting there and back easier.",
    mapsCta: "Open in Google Maps",
    coordinates: "Coordinates",
  },
  travel: {
    kicker: "Getting here & where to stay",
    title: "Your journey to Greece",
    intro:
      "We can’t wait to welcome you to Greece! If you have any questions or need help with travel or accommodation arrangements, please don’t hesitate to contact us directly. We’ll be happy to help!",
    fly: { title: "Fly in", text: "The nearest airport is Athens International Airport (ATH)." },
    seaside: {
      title: "A seaside escape",
      text: "We recommend looking for accommodation in Anavyssos, Lagonisi or Porto Rafti.",
    },
    city: {
      title: "Stay in the city",
      text: "You can also stay in the centre of Athens, although it is a little further from the venue.",
    },
  },
  dress: {
    kicker: "Dress code",
    title: "Mediterranean Garden Formal",
    intro:
      "We invite you to dress for an elegant summer evening in Greece. Think elegant summer outfits, lovely dresses, light shirts and comfortable shoes suitable for a garden setting. We’d love everyone to look their best while keeping it relaxed and comfortable!",
    note: "**A little note:** our celebration takes place in a garden, so please choose shoes suitable for walking on grass. September evenings can be cooler, so a light layer is always a good idea.",
    paletteLabel: "Colour inspiration",
    swatches: { champagne: "Champagne", sage: "Sage", olive: "Olive", lemon: "Soft lemon", beige: "Beige" },
  },
  rsvp: {
    kicker: "Kindly RSVP",
    title: "Will you join us?",
    date: "19 September 2027 · Athens",
    intro:
      "We would love to celebrate this special day with you! Please let us know if you’ll be joining us by **31 March 2027**. Include the full names of everyone attending, including children, and any dietary requirements or allergies.",
    nameLabel: "Your full name",
    attendingLegend: "Will you be joining us?",
    accept: "Joyfully accepts",
    decline: "Regretfully declines",
    guestsLabel: "Full names of all other guests, including children",
    dietLabel: "Dietary requirements or allergies",
    submit: "Send my RSVP",
    sending: "Sending…",
    deadline: "RSVP deadline: 31 March 2027",
    thanksTitle: "Thank you!",
    thanksAccept: "We can’t wait to celebrate with you.",
    thanksDecline: "We’ll miss you on the day — thank you for letting us know.",
    errors: {
      name: "Please tell us your full name.",
      attending: "Please let us know whether you’ll be joining us.",
      generic: "Something went wrong and your RSVP wasn’t sent. Please try again, or contact us directly.",
    },
  },
  music: {
    title: "Help us fill the dance floor",
    text: "We’re putting together the soundtrack to our special day, and we’d love your help! Have a favourite song, a classic dance-floor hit or a tune that always gets you moving? Add it to our playlist and help us make the night unforgettable.",
    cardLabel: "Open our wedding playlist on Spotify",
    cardTitle: "Our Wedding Playlist",
    saveTheDate: "SAVE THE DATE",
    saveTheDateDate: "SEPTEMBER 19, 2027",
    playlistName: "Our Love Story - Wedding Edition",
    addSong: "Add a song",
    cta: "Add your song to our playlist",
    photoAlt: "Modestas kissing Valia on the cheek as she smiles and shows her engagement ring",
  },
  gifts: {
    kicker: "A little note on gifts",
    title: "Your presence is our present",
    text: "Your presence at our wedding is already the greatest gift we could ask for! For those who would also like to give us something, gifts are always welcome. In keeping with Greek tradition, a monetary gift is also a lovely option. If you prefer, you’re very welcome to bring it with you on the day, or use one of the bank details below.",
    greece: "Transfers within Greece",
    international: "International transfers · Revolut",
  },
  faq: {
    kicker: "Good to know",
    title: "Questions & answers",
    items: [
      {
        q: "What time should we arrive?",
        a: "Please aim to arrive between 17:45 and 18:00. We kindly ask everyone to be on time, as September daylight is precious and we’d love to make the most of it together!",
      },
      {
        q: "What is the dress code?",
        a: "Our dress code is Mediterranean Garden Formal. Think elegant garden-party outfits, lovely dresses and smart summer attire. Please avoid stilettos, as the celebration will take place on grass. We also recommend bringing a light jacket, as the venue is up in the mountains and evenings can get chilly.",
      },
      {
        q: "Will the wedding be outdoors?",
        a: "Yes! Both the ceremony and reception will take place outdoors. The venue does have an indoor area, just in case it’s needed, but we’re all manifesting a beautiful, clear-sky day!",
      },
      {
        q: "Is parking available?",
        a: "Yes! Valet parking will be available just outside the venue, so you can arrive and leave with ease.",
      },
      {
        q: "Can I bring a plus-one?",
        a: "As we’re keeping our wedding intimate, invitations will be extended individually. If you’d like to bring a plus-one and this hasn’t already been included in your invitation, please contact us directly.",
      },
      {
        q: "Can you accommodate dietary requirements or allergies?",
        a: "Absolutely! We’ll do our best to accommodate dietary requirements and allergies. Please include all relevant details when submitting your RSVP by 31 March 2027, so we have enough time to make the necessary arrangements.",
      },
      {
        q: "Will food and drinks be provided?",
        a: "Of course! There will be a full buffet, with free-flowing wine and beer throughout the celebration.",
      },
      {
        q: "Will there be an open bar?",
        a: "Yes! We’ll also have an open bar with dedicated drink menus for the party, so get ready to celebrate!",
      },
      {
        q: "Where should I stay?",
        a: "For a seaside stay, we recommend Anavyssos, Lagonisi or Porto Rafti. Athens city centre is also an option, although it is a little further from the wedding venue.",
      },
      {
        q: "How do I get to the venue?",
        a: "The venue is accessible by car, and valet parking will be available. If you won’t have a car, please contact us and we’ll be happy to help arrange a taxi or shared shuttle service.",
      },
      {
        q: "Do I need to RSVP?",
        a: "Yes, please let us know by 31 March 2027. Remember to include the full names of everyone attending, including children, to help us organise the seating plan.",
      },
    ],
  },
  footer: {
    title: "Until we celebrate together…",
    text: "Thank you for being part of our lives and for making the journey to celebrate with us. We feel incredibly lucky to share this special moment with the people we love.",
    withLove: "With love,",
    date: "19 · 09 · 2027 · Athens",
    countdown: "{d} days · {h} h · {m} m · {s} s",
  },
};
