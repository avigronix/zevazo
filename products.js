/* ============================================================
   ZEVAZO: STORE DETAILS + PRODUCT LIST
   Naya product add karna ho to sirf ye file edit karni hai.
   ============================================================ */

const STORE = {
  name: "ZEVAZO",
  whatsapp: "919386474799",            // country code + number, bina + ya space ke
  phoneShown: "+91 93864 74799",
  contactName: "Amrendra Ji",
  company: "A R Enterprises",
  city: "Patna, Bihar 800014",
  email: "arenterprises2k99@gmail.com",

  // Ye teen khali hai to site par nahi dikhte. Pata chalte hi bhar do, footer me aa jayenge.
  address: "",                         // dukaan / office ka address, city ke bina
  gstin: "",
  hours: ""                            // jaise "Mon to Sat, 10 am to 7 pm"
};

/* NAYA PRODUCT: neeche wale { ... } block ko copy karke list ke end me paste karo.

   id        har product ka alag, bina space (cart isi se chalta hai, baad me mat badalna)
   packs     har pack ka name, price aur mrp. Pehla wala by default select rahega.
             pieces = pack me kitne piece (per piece rate dikhane ke liye)
             price: null likhoge to "Price on WhatsApp" dikhega
   unit      ek piece ko kya bolte hai: "sponge", "mirror"
   images    [photo ka path, photo me kya hai]. Pehli photo main photo hai.
             webp, 1000px chaudi, 100 KB ke andar rakho. Kitni bhi photo daal sakte ho.
   steps     { text, image } ; image optional hai
   inStock   false karoge to "Out of stock" dikhega
   goodOn, notOn, tip, amazon   optional hai, hata sakte ho
*/
const PRODUCTS = [
  {
    id: "magic-eraser-4",
    name: "Magic Eraser cleaning sponge",
    unit: "sponge",
    packs: [
      { name: "Pack of 4",  pieces: 4,  price: 189, mrp: 315 },
      { name: "Pack of 5",  pieces: 5,  price: 225, mrp: 390 },
      { name: "Pack of 8",  pieces: 8,  price: 331, mrp: 630 },
      { name: "Pack of 10", pieces: 10, price: 389, mrp: 780 },
      { name: "Pack of 12", pieces: 12, price: 429, mrp: 945 }
    ],
    images: [
      ["images/eraser-box.webp", "ZEVAZO Magic Eraser box, 4 pack"],
      ["images/eraser-size.webp", "Sponge held in a wet hand, size 10 by 6 by 2 cm"],
      ["images/eraser-before-after.webp", "Before and after on shoes, wall, faucet and switch board"],
      ["images/eraser-surfaces.webp", "Sponge used on wall, tile, sink, shoe, table and car dashboard"],
      ["images/eraser-results.webp", "Before and after on wall marks, sink stains and a shoe sole"],
      ["images/eraser-uses.webp", "Box and sponges with kitchen, bathroom, wall, shoe, furniture and car uses"],
      ["images/eraser-everywhere.webp", "Places to use the sponge around the home"],
      ["images/eraser-how.webp", "Three steps: wet, squeeze, wipe"]
    ],
    inStock: true,
    amazon: "https://www.amazon.in/dp/B0HW7F14DB",
    summary: "Lifts stains, dirt and scuff marks off everyday surfaces. No detergent needed: wet it, squeeze it, rub.",
    specs: [
      ["Material", "Melamine foam"],
      ["Sponge size", "10 × 6 × 2 cm"],
      ["Colour", "White"],
      ["Use on", "Walls, tiles, kitchen counters, sinks, appliances, switch boards, furniture, shoes, car interior"],
      ["Reusable", "Yes, rinse after use"],
      ["Best before", "36 months from manufacture"],
      ["Made in", "India"],
      ["Manufactured by", "Best Filters, Chittoor 517002"],
      ["Marketed by", "A R Enterprises"]
    ],
    steps: [
      { text: "Wet the sponge with clean water.", image: "images/step-1.webp" },
      { text: "Squeeze gently to remove extra water.", image: "images/step-2.webp" },
      { text: "Rub the mark lightly until it is gone.", image: "images/step-3.webp" }
    ],
    tip: "Test a small hidden area first, especially on glossy paint, polished or coated surfaces."
  },
  {
    id: "oval-mirror-1",
    name: "Oval acrylic mirror sticker",
    unit: "mirror",
    packs: [
      { name: "Pack of 1", pieces: 1, price: 149, mrp: 499 },
      { name: "Pack of 2", pieces: 2, price: 249, mrp: 799 },
      { name: "Pack of 3", pieces: 3, price: 349, mrp: 999 }
    ],
    images: [
      ["images/mirror-main.webp", "Oval unframed acrylic mirror sticker"],
      ["images/mirror-size.webp", "Mirror size: 30 cm tall, 20 cm wide"],
      ["images/mirror-bathroom.webp", "Mirror above a bathroom basin"],
      ["images/mirror-hall.webp", "Mirror on a wall above a bench"],
      ["images/mirror-door.webp", "Mirror on a wooden door, with the adhesive backing being peeled"],
      ["images/mirror-film.webp", "Clear protective film being peeled off the mirror"],
      ["images/mirror-surfaces.webp", "Chart of surfaces the mirror sticks to and does not stick to"]
    ],
    inStock: true,
    amazon: "https://www.amazon.in/dp/B0HTFVJ528",
    summary: "An unframed silver mirror that sticks on without drilling. Light enough for a bedroom, bathroom, dressing area or door.",
    specs: [
      ["Size", "30 × 20 cm, 0.2 cm thick"],
      ["Weight", "42 g"],
      ["Material", "Acrylic"],
      ["Shape", "Oval, unframed"],
      ["Colour", "Silver"],
      ["Fixing", "Self-adhesive, no drilling"],
      ["Use", "Indoor, on smooth surfaces"],
      ["Model", "ZEVAZO-MIRROR-01"],
      ["Sold by", "A R Enterprises"]
    ],
    steps: [
      { text: "Clean the surface and let it dry fully." },
      { text: "Peel off the backing and stick the mirror from one edge to the other." },
      { text: "Press all over, then peel off the clear film on the front." }
    ],
    goodOn: ["Smooth tile", "Flat marble", "Glass", "Flat board", "Flat metal"],
    notOn: ["Uneven walls", "Loose paint", "Wallpaper", "Soft covers", "Rough cement"]
  }
];

/* BEFORE / AFTER slider: [naam, pehle ki photo, baad ki photo]. Dono photo same size ki rakho. */
const BEFORE_AFTER = [
  ["Wall marks",   "images/wall-before.webp",   "images/wall-after.webp"],
  ["Shoes",        "images/shoes-before.webp",  "images/shoes-after.webp"],
  ["Switch board", "images/switch-before.webp", "images/switch-after.webp"]
];

/* KAHAN USE HOTA HAI: [naam, photo] */
const PLACES = [
  ["Walls",         "images/use-wall.webp"],
  ["Tiles",         "images/use-tile.webp"],
  ["Sink",          "images/use-sink.webp"],
  ["Shoes",         "images/use-shoe.webp"],
  ["Table",         "images/use-table.webp"],
  ["Car dashboard", "images/use-car.webp"]
];

/* SAWAAL-JAWAB: ["sawaal", "jawab"]. Return, delivery time waghera ke jawab yahin add karna. */
const FAQ = [
  ["How do I pay?", "You do not pay on this website. After you send your order on WhatsApp, we confirm the delivery charge and payment method with you in the chat."],
  ["How do I know the product is genuine?", "The same products are listed on Amazon under the ZEVAZO brand, sold by A R Enterprises. Use the View on Amazon link on each product to check."],
  ["Will the Magic Eraser scratch my surface?", "It is made for gentle cleaning on suitable surfaces when it is wet. Rub lightly and test a small hidden area first, especially on glossy paint, polished or coated surfaces."],
  ["Can I use the sponge more than once?", "Yes. Rinse it after use and use it again. The foam wears down slowly as you rub, like a pencil eraser."],
  ["Will the mirror stick to my wall?", "It holds on smooth, flat surfaces such as tile, marble, glass, flat board and metal. It does not hold on uneven walls, loose paint, wallpaper or rough cement."],
  ["How big is the mirror?", "30 cm tall and 20 cm wide. It is acrylic, 0.2 cm thick, and weighs 42 g."]
];
