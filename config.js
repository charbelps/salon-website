/* =====================================================================
   config.js — ALL the salon's content lives here.
   Edit the values below and refresh the page to see your changes.
   Keep the quotes "..." and commas , exactly as they are.

   NOTE: The page title, Google description and link-preview text are
   also written at the top of index.html (Google and WhatsApp previews
   can't read this file). If you change the name or address here,
   update them there too.
   ===================================================================== */

window.SITE = {

  /* ---------- 1. Basics ---------- */
  name: "Snatched & Nailed",
  tagline: "Nails that scream confidence.",
  shortIntro: "Hygiene • Precision • Aesthetic. Manicures, pedicures and nail designs in Sin El Fil, Beirut.",
  // Big photo behind the top of the page. Leave empty ("") to use the soft pink gradient instead.
  // Keep empty until there's a high-quality original photo.
  heroImage: "",
  // Salon logo, shown at the top of the page and in the footer. Leave empty ("") for no logo.
  // (The browser-tab icon and link-preview picture are set in index.html.)
  logo: "images/logo.png",

  /* ---------- 2. Contact ---------- */
  // Phone as people should SEE it:
  phoneDisplay: "+961 81 335 481",
  // WhatsApp number: country code + number, digits only (no +, no spaces, no leading 0)
  whatsappNumber: "96181335481",
  // Message that appears pre-typed when someone taps ANY WhatsApp / Book button
  whatsappMessage: "Hi! I'd like to book an appointment.",
  // Message when someone taps a service in the price list — the service name is added at the end,
  // e.g. "Hi! I'd like to book: Liquid Builder Colored"
  serviceMessage: "Hi! I'd like to book: ",
  instagramHandle: "snatchedandnailed",   // without the @

  /* ---------- 3. Location ---------- */
  // Address shown on the page. Add the street / building once known.
  address: "Sin El Fil, Beirut, Lebanon",
  // Exact spot for the embedded map: "latitude,longitude"
  // (in Google Maps, right-click the spot and click the numbers to copy them)
  mapQuery: "33.885397,35.537177",
  // Link for the "Get directions" button (Google Maps → Share → Copy link)
  mapLink: "https://maps.app.goo.gl/AjtG8dwewVQkqVx47",

  /* ---------- 4. Opening hours ---------- */
  hours: [
    { days: "Tuesday – Saturday", time: "9:00 AM – 7:00 PM" },
    { days: "Sunday & Monday",   time: "Closed" }
  ],

  /* ---------- 5. Services & prices ----------
     Each category:  category (title), note (optional, small text under the title), items.
     Each item:      name, price, duration (optional), note (optional),
                     popular: true (optional, shows a "Popular" badge).
     price can be a number (8 → "$8") or text where the number gets the $ added
     ("from 0.50 per nail" → "from $0.50 per nail", "+2" → "+$2"). */
  currency: "$",
  services: [
    {
      category: "Manicure",
      items: [
        { name: "Regular Manicure",              price: 8,  duration: "30 min" },
        { name: "Manicure without Color",        price: 5,  duration: "30 min" },
        { name: "Pose Mains",                    price: 5,  duration: "20 min" }
      ]
    },
    {
      category: "Pedicure",
      items: [
        { name: "Regular Pedicure",              price: 10, duration: "45 min" },
        { name: "Pedicure without Color",        price: 8,  duration: "40 min" },
        { name: "Pedicure with Gel Color",       price: 30, duration: "80 min" },
        { name: "Pose Pieds",                    price: 5,  duration: "20 min" }
      ]
    },
    {
      category: "Liquid Builder",
      note: "Russian manicure included",
      items: [
        { name: "Liquid Builder Colored",        price: 20, duration: "60 min", popular: true },
        { name: "Liquid Builder + Regular Polish", price: 25, duration: "50 min" },
        { name: "Liquid Builder + Gel Color",    price: 30, duration: "60 min" }
      ]
    },
    {
      category: "Extensions",
      note: "Russian manicure included",
      items: [
        { name: "Full Set Gel Extensions, with gel color", price: 50, duration: "120 min" },
        { name: "Refill with Gel Color",         price: 30, duration: "90 min" },
        { name: "Refill with Regular Color",     price: 25, duration: "75 min" }
      ]
    },
    {
      category: "Extras",
      items: [
        { name: "Nail Designs",                  price: "from 0.50 per nail", note: "Depends on the design" },
        { name: "French",                        price: "+1" },
        { name: "Ombre / Cat Eye",               price: "+1" },
        { name: "Broken Nail Repair",            price: 1 }
      ]
    }
  ],

  /* ---------- 6. Gallery ----------
     Put photos in the /images folder and list them here.
     "alt" describes the photo for Google and for blind visitors. */
  gallery: [
    { src: "images/work-1.jpg", alt: "Glossy red square nails" },
    { src: "images/work-3.jpg", alt: "Soft pink almond nails with a Russian manicure" },
    { src: "images/work-2.jpg", alt: "Milky white and brown almond nails with a leopard and gold accent nail" },
    { src: "images/work-4.jpg", alt: "Burgundy cat eye almond nails" }
  ],

  /* ---------- 7. About ---------- */
  aboutTitle: "Your all time fav nail tech",   // from her Instagram bio; could become "Hi, I'm <her name>"
  aboutText: [
    "Nails that scream confidence — that's what every appointment is about.",
    "Hygiene, precision and aesthetic come first: clean, sterilised tools, careful detail work, and designs made to suit you."
  ],
  aboutImage: "images/about.svg",

  /* ---------- 8. Colors ---------- */
  // Black & cream, matching her logo, with one soft taupe accent.
  colors: {
    primary:     "#151412",   // soft black — buttons
    primaryDark: "#3b3630",   // charcoal — button hover, headings, prices
    onPrimary:   "#f2e9da",   // logo cream — text and icons on black
    accent:      "#8a7458",   // warm taupe — thin lines, small notes, "Nail Studio"
    background:  "#f6f0e7",   // cream page background
    surface:     "#fffcf7",   // warm white cards
    text:        "#161412",   // main text
    muted:       "#756b60",   // secondary text (durations, notes)
    line:        "#e7ddcf",   // thin dividers and card borders
    heroFrom:    "#faf6ef",   // top gradient, light cream…
    heroTo:      "#e9dfcf",   // …to deeper cream
    footerBg:    "#111110",   // black footer
    footerText:  "#cfc5b5",   // cream-grey footer text
    whatsapp:    "#25d366",   // WhatsApp green — floating WhatsApp button + WhatsApp contact icon
    instagram:   "#151412"    // Instagram contact icon (black instead of the rainbow)
  },

  /* ---------- 9. Good to know (FAQ) ----------
     Short questions and answers shown above "Get in Touch".
     Only write things that are true today; remove a line to hide it. */
  faq: [
    { q: "How do I book?", a: "Send us a message on WhatsApp with the service you'd like and a day that suits you. We confirm your time there." },
    { q: "Where are you?", a: "In Sin El Fil, Beirut. Tap \"Get directions\" above for the map." },
    { q: "Is a Russian manicure included?", a: "Yes, with every Liquid Builder and Extensions service." },
    { q: "How much are nail designs?", a: "From $0.50 per nail, depending on the design." },
    { q: "How can I pay?", a: "Cash or Whish." },
    { q: "Bridal party or girls' night?", a: "Message us on WhatsApp and we'll plan it with you." }
  ],

  /* ---------- 10. Visit counts ----------
     Counts page visits and WhatsApp taps (no cookies, nothing personal).
     Leave empty ("") to turn it off. The address is the salon agent on Google Cloud Run. */
  statsUrl: "https://salon-agent-890976894913.europe-west1.run.app/api/t"
};
