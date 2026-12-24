/* =========================================================
   Hamze General Trading: Main Script
   ========================================================= */

/* ---------- Site config: edit contact details here ---------- */
const CONFIG = {
  whatsapp: "96171541633",           // International format, digits only
};

/* ---------- Categories: order, labels and brands ---------- */
const CATEGORIES = {
  oils:      { step: "01", label: "Oils & Greases",         brands: ["Wolver", "Lukoil", "Crown", "Atlantic", "Nova", "Petronas", "Repsol", "Lublan", "Technomax"] },
  filters:   { step: "02", label: "Filters",                brands: ["Flowline", "Hengst", "Mexx"] },
  tires:     { step: "03", label: "Tires",                  brands: ["Doublestar", "iLink", "VinMax", "Maxzez"] },
  batteries: { step: "04", label: "Batteries",              brands: ["AK", "Euro", "Five Lotus", "Neosung", "Apollo", "Mondial", "Tianneng", "Durabelpro"] },
  tools:     { step: "05", label: "Tire Tools & Equipment", brands: [] },
  additives: { step: "06", label: "Additives",              brands: [] },
  coolant:   { step: "07", label: "Coolant & Antifreeze",   brands: [] },
};

// Brand logos in images/brands/<file>.webp (brands without one show as text)
const BRAND_LOGOS = {
  Doublestar: "doublestar", iLink: "ilink", VinMax: "vinmax", Maxzez: "maxzez",
  AK: "ak", Euro: "euro", "Five Lotus": "five-lotus", Neosung: "neosung", Apollo: "apollo", Tianneng: "tianneng",
};
const brandBadge = (b) => BRAND_LOGOS[b]
  ? `<li class="brand-logo"><img src="images/brands/${BRAND_LOGOS[b]}.webp" alt="${b}" loading="lazy" decoding="async" /></li>`
  : `<li>${b}</li>`;

/* ---------- Brand ranges: images live in images/products/<brand>/ ---------- */
const brandLine = (brand) => (img, name, desc, specs) =>
  ({ cat: "oils", icon: "oil", img: `${brand.toLowerCase()}/${img}`, name: `${brand} ${name}`, brand, desc, specs });
// Oil type drives the sub-filter on the Oils tab (see OIL_TYPES)
const ofType = (type, items) => items.map((p) => ({ ...p, type }));
const wolver = brandLine("Wolver");
const lukoil = brandLine("Lukoil");

const W_CAR = "Wolver motor oil for passenger cars, SUVs and light vans.";
const W_ATF = "Wolver automatic transmission fluid.";
const WOLVER_PRODUCTS = [
  ...ofType("car", [
    wolver("motor-oil--ecotec-0w-16",               "Ecotec 0W-16",         W_CAR, ["0W-16", "Motor oil"]),
    wolver("motor-oil--ecotec-5w-30",               "Ecotec 5W-30",         W_CAR, ["5W-30", "Motor oil"]),
    wolver("passenger-cars--ecotec-10w-40",         "Ecotec 10W-40",        W_CAR, ["10W-40", "Motor oil"]),
    wolver("passenger-cars--hightec-0w-20",         "HighTec 0W-20",        W_CAR, ["0W-20", "Motor oil"]),
    wolver("passenger-cars--hightec-0w-40",         "HighTec 0W-40",        W_CAR, ["0W-40", "Motor oil"]),
    wolver("passenger-cars--protec-0w-30",          "ProTec 0W-30",         W_CAR, ["0W-30", "Motor oil"]),
    wolver("passenger-cars--ultratec-5w-20",        "UltraTec 5W-20",       W_CAR, ["5W-20", "Motor oil"]),
    wolver("passenger-cars--ultratec-a1-5w-30",     "UltraTec A1 5W-30",    W_CAR, ["5W-30", "Motor oil"]),
    wolver("passenger-cars--ultratec-5w-40",        "UltraTec 5W-40",       W_CAR, ["5W-40", "Motor oil"]),
    wolver("passenger-cars--supertec-5w-30",        "SuperTec 5W-30",       W_CAR, ["5W-30", "Motor oil"]),
    wolver("passenger-cars--supertec-5w-40",        "SuperTec 5W-40",       W_CAR, ["5W-40", "Motor oil"]),
    wolver("passenger-cars--super-light-10w-40",    "Super Light 10W-40",   W_CAR, ["10W-40", "Motor oil"]),
    wolver("passenger-cars--super-dynamic-15w-40",  "Super Dynamic 15W-40", W_CAR, ["15W-40", "Motor oil"]),
    wolver("motor-oil--rally-st-5w-50",             "Rally ST 5W-50",       W_CAR, ["5W-50", "Motor oil"]),
    wolver("motor-oil--rally-special-10w-60",       "Rally Special 10W-60", W_CAR, ["10W-60", "Motor oil"]),
  ]),
  ...ofType("transmission", [
    wolver("transmission-oil--super-fluid-atf-6000", "Super Fluid ATF 6000", W_ATF, ["ATF", "Automatic"]),
  ]),
];

const LUKOIL_PRODUCTS = [
  ...ofType("car", [  // Passenger cars
    lukoil("genesis-special-0w-20",     "Genesis Special 0W-20",     "Low-viscosity synthetic oil for modern fuel-efficient petrol and hybrid cars that call for 0W-20.", ["0W-20", "Synthetic", "ACEA C5"]),
    lukoil("genesis-special-5w-20",     "Genesis Special 5W-20",     "Fuel-saving synthetic oil for petrol and diesel cars that specify 5W-20.", ["5W-20", "Synthetic", "ACEA A1/B1"]),
    lukoil("genesis-special-5w-30",     "Genesis Special 5W-30",     "Low-ash synthetic oil for modern petrol and diesel cars, safe for particulate filters (DPF).", ["5W-30", "Synthetic", "ACEA C3"]),
    lukoil("genesis-special-5w-40",     "Genesis Special 5W-40",     "Fully synthetic oil for petrol and diesel cars, including engines with particulate filters (DPF).", ["5W-40", "Fully synthetic", "API SN/CF · C3"]),
    lukoil("genesis-universal-10w-40",  "Genesis Universal 10W-40",  "Synthetic-technology oil for everyday petrol and diesel cars, including older and high-mileage engines.", ["10W-40", "Synthetic technology", "ACEA A3/B4"]),
    lukoil("luxe-10w-40",               "Luxe 10W-40",               "Semi-synthetic all-round oil for petrol and diesel cars in daily driving.", ["10W-40", "Semi-synthetic", "API SL/CF"]),
    lukoil("luxe-20w-50",               "Luxe 20W-50",               "Mineral oil for older and worn engines, and for hot-climate driving.", ["20W-50", "Mineral", "API SL"]),
  ]),
  ...ofType("truck", [  // Trucks & heavy duty
    lukoil("avantgarde-professional-xla-10w-40", "Avantgarde Professional XLA 10W-40", "Fully synthetic heavy-duty oil for modern diesel trucks and buses on long service intervals.", ["10W-40", "Fully synthetic", "20L"]),
    lukoil("avantgarde-ultra-15w-40-5l",  "Avantgarde Ultra 15W-40 (5L)",  "Semi-synthetic oil for diesel engines in trucks, pickups and commercial vehicles.", ["15W-40", "Semi-synthetic", "API CI-4 · 5L"]),
    lukoil("avantgarde-ultra-15w-40-20l", "Avantgarde Ultra 15W-40 (20L)", "Mineral heavy-duty oil for diesel trucks, buses and construction machinery.", ["15W-40", "Mineral", "ACEA E7 · 20L"]),
    lukoil("avantgarde-ultra-20w-50",   "Avantgarde Ultra 20W-50",   "Mineral heavy-duty oil for older diesel engines in trucks and machinery.", ["20W-50", "Mineral", "API CI-4 · 20L"]),
  ]),
  ...ofType("transmission", [  // Transmission
    lukoil("atf",             "ATF",             "Semi-synthetic fluid for conventional automatic transmissions.", ["ATF", "Semi-synthetic"]),
    lukoil("atf-synth-asia",  "ATF Synth Asia",  "Fully synthetic ATF for automatic gearboxes in Japanese and Korean cars.", ["ATF", "Fully synthetic", "Asian cars"]),
    lukoil("atf-synth-multi", "ATF Synth Multi", "Synthetic multi-vehicle ATF covering a wide range of automatic transmissions.", ["ATF", "Synthetic", "Multi-vehicle"]),
    lukoil("dctf",            "DCTF",            "Fully synthetic fluid for dual-clutch (DCT / DSG) transmissions.", ["DCT", "Fully synthetic"]),
  ]),
  ...ofType("moto", [  // Motorcycles
    lukoil("moto-4t-pro-10w-40", "Moto 4T Pro 10W-40", "Synthetic oil for high-performance four-stroke motorcycles.", ["4T", "10W-40", "Synthetic · API SN"]),
    lukoil("moto-4t-10w-40",     "Moto 4T 10W-40",     "Semi-synthetic oil for four-stroke motorcycles, scooters and ATVs.", ["4T", "10W-40", "Semi-synthetic"]),
    lukoil("moto-2t",            "Moto 2T",            "Mineral oil for two-stroke engines in motorcycles, scooters and small boats.", ["2T", "Mineral"]),
  ]),
];

/* ---------- Product catalog: add / edit items here ---------- */
const PRODUCTS = [
  { cat: "oils", type: "car", icon: "oil", img: "car-oil", name: "Passenger Car Oils",         desc: "Synthetic, semi-synthetic and mineral motor oils for cars and SUVs.", specs: ["0W-20", "5W-30", "5W-40", "10W-40"] },
  { cat: "oils", type: "truck", icon: "oil", img: "diesel-oil", name: "Truck & Diesel Oils",        desc: "Heavy-duty motor oils for trucks, buses and commercial fleets.", specs: ["15W-40", "20W-50", "CI-4", "CK-4"] },
  { cat: "oils", type: "transmission", icon: "oil", img: "transmission-oil", name: "Transmission Oils",          desc: "Manual gear oils, ATF and differential oils.", specs: ["ATF", "75W-90", "80W-90", "85W-140"] },
  { cat: "oils", type: "moto", icon: "oil", img: "moto-oil", name: "Motorcycle Oils",            desc: "Two-stroke and four-stroke oils for motorcycles and scooters.", specs: ["4T", "2T", "10W-40", "20W-50"] },
  { cat: "oils", type: "grease", icon: "oil", img: "grease", name: "Greases",                    desc: "Multi-purpose and high-pressure greases for vehicles and machinery.", specs: ["Lithium", "EP2", "Multi-purpose"] },
  ...WOLVER_PRODUCTS,
  ...LUKOIL_PRODUCTS,
  { cat: "filters",   icon: "filter",  img: "oil-filter", name: "Oil Filters",                desc: "Spin-on and cartridge oil filters for cars, trucks and generators.", specs: ["Spin-on", "Cartridge"] },
  { cat: "filters",   icon: "filter",  img: "air-filter", name: "Air Filters",                desc: "Engine air filters for all major car and truck fitments.", specs: ["Panel", "Round", "Heavy-duty"] },
  { cat: "tires",     icon: "tire",    img: "pcr-tire", name: "Passenger Tires (PCR)",      desc: "Tires for cars, SUVs and light vans.", specs: ["R13–R22", "SUV", "All-season"] },
  { cat: "tires",     icon: "tire",    img: "tbr-tire", name: "Truck & Bus Tires (TBR)",    desc: "Steer, drive and trailer tires for trucks and buses.", specs: ["22.5\"", "24.5\"", "Radial"] },
  { cat: "tires",     icon: "tire",    img: "moto-tire", name: "Motorcycle Tires",           desc: "Front and rear tires for motorcycles and scooters.", specs: ["Tube", "Tubeless", "Scooter"] },
  { cat: "batteries", icon: "battery", img: "five-lotus-battery", name: "Passenger Car Batteries",    desc: "Maintenance-free batteries for cars and SUVs.", specs: ["12V", "45–100Ah"] },
  { cat: "batteries", icon: "battery", img: "hd-battery", name: "Heavy-Duty Batteries",       desc: "High-capacity batteries for trucks, buses and equipment.", specs: ["12V", "120–200Ah"] },
  { cat: "batteries", icon: "battery", img: "moto-battery", name: "Motorcycle Batteries",       desc: "Compact batteries for motorcycles and scooters.", specs: ["12V", "4–20Ah"] },
  { cat: "batteries", icon: "battery", img: "gel-battery", name: "Deep Cycle Gel Batteries",   desc: "Gel batteries for solar, UPS and backup power.", specs: ["Gel", "Deep cycle"] },
  { cat: "batteries", icon: "battery", img: "agm-battery", name: "AGM Start-Stop Batteries",   desc: "AGM batteries for vehicles with start-stop systems.", specs: ["AGM", "Start-stop"] },
  { cat: "tools",     icon: "wrench",  img: "tire-changer", name: "Tire Changer Machines",      desc: "Professional machines for mounting and removing tires.", specs: ["Car", "Truck"] },
  { cat: "tools",     icon: "tire",    img: "balancer", name: "Wheel Balancers",            desc: "Wheel balancing machines for workshops and tire shops.", specs: ["Car", "Truck"] },
  { cat: "tools",     icon: "gauge",   img: "compressor", name: "Air Compressors & Inflation", desc: "Compressors, inflators and inflation equipment.", specs: ["Compressors", "Inflators"] },
  { cat: "tools",     icon: "wrench",  img: "puncture", name: "Puncture Repair Tools & Plugs", desc: "Repair kits, plugs and insertion tools for punctures.", specs: ["Kits", "Plugs"] },
  { cat: "tools",     icon: "package", img: "patch", name: "Tire Patches & Vulcanizing", desc: "Patches, vulcanizing cement and repair materials.", specs: ["Patches", "Cement"] },
  { cat: "tools",     icon: "package", img: "weights", name: "Wheel Weights & Valves",     desc: "Balancing weights and tire valves.", specs: ["Clip-on", "Adhesive", "Valves"] },
  { cat: "tools",     icon: "gauge",   img: "gauge", name: "Tire Pressure Gauges",       desc: "Pressure gauges for cars, trucks and motorcycles.", specs: ["Analog", "Digital"] },
  { cat: "tools",     icon: "wrench",  img: "jack", name: "Jacks & Wheel Removal Tools", desc: "Jacks, wheel wrenches and wheel removal tools.", specs: ["Jacks", "Wrenches"] },
  { cat: "tools",     icon: "shield",  img: "safety", name: "Safety & Protective Equipment", desc: "Safety and protective equipment for tire service work.", specs: ["Gloves", "Goggles", "Safety cages"] },
  { cat: "additives", icon: "fluid",   img: "engine-additive", name: "Engine Additives",           desc: "Oil treatments, engine flushes and stop-leak products.", specs: ["Treatment", "Flush"] },
  { cat: "additives", icon: "fluid",   img: "trans-additive", name: "Transmission Additives",     desc: "Additives for gearboxes and automatic transmissions.", specs: ["Manual", "Automatic"] },
  { cat: "additives", icon: "fluid",   img: "fuel-additive", name: "Fuel Additives",             desc: "Fuel system cleaners and octane or cetane boosters.", specs: ["Petrol", "Diesel"] },
  { cat: "additives", icon: "spray",   img: "spray", name: "Sprays",                     desc: "Maintenance and cleaning sprays for vehicles and workshops.", specs: ["Cleaners", "Lubricants"] },
  { cat: "coolant",   icon: "snow",    img: "coolant", name: "Ready-Mix Coolant",          desc: "Ready-to-use coolant and antifreeze.", specs: ["OAT", "HOAT", "G12/G13"] },
  { cat: "coolant",   icon: "snow",    img: "antifreeze", name: "Antifreeze Concentrate",     desc: "Concentrated antifreeze for mixing with water.", specs: ["Concentrate", "G11", "G12"] },
];

/* ---------- Product photo credits (Wikimedia Commons) ---------- */
const PHOTO_CREDITS = [
  {"file": "Car Oil Change (17218054110).jpg", "author": "Tony Webster from Minneapolis, Minnesota, United States", "license": "CC BY 2.0", "url": "https://commons.wikimedia.org/wiki/File:Car_Oil_Change_(17218054110).jpg"},
  {"file": "Drum (container).jpg", "author": "Meggar at English Wikipedia", "license": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Drum_(container).jpg"},
  {"file": "Shell GELCO POWER GEAR (Gear Oil).png", "author": "Mj-bird", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Shell_GELCO_POWER_GEAR_(Gear_Oil).png"},
  {"file": "Detail view of a large single-cylinder air-cooled motorcycle engine.jpg", "author": "Yanko Malinov", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Detail_view_of_a_large_single-cylinder_air-cooled_motorcycle_engine.jpg"},
  {"file": "Graphite grease - Графитовая смазка.jpg", "author": "Retired electrician", "license": "CC0", "url": "https://commons.wikimedia.org/wiki/File:Graphite_grease_-_%D0%93%D1%80%D0%B0%D1%84%D0%B8%D1%82%D0%BE%D0%B2%D0%B0%D1%8F_%D1%81%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0.jpg"},
  {"file": "Olejový filtr s těsněním.jpg", "author": "Voton.cz autodíly", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Olejov%C3%BD_filtr_s_t%C4%9Bsn%C4%9Bn%C3%ADm.jpg"},
  {"file": "Under the hood of car.jpg", "author": "Envy fstop", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Under_the_hood_of_car.jpg"},
  {"file": "Dirty car tires.jpg", "author": "PheobeLongneck", "license": "CC0", "url": "https://commons.wikimedia.org/wiki/File:Dirty_car_tires.jpg"},
  {"file": "Dump semi-trailer truck.jpg", "author": "Cjp24", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Dump_semi-trailer_truck.jpg"},
  {"file": "Tires for motorcycle racing (3).jpg", "author": "Cjp24", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Tires_for_motorcycle_racing_(3).jpg"},
  {"file": "Batterie TUNDRA EFB.jpg", "author": "Rombat france", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Batterie_TUNDRA_EFB.jpg"},
  {"file": "Interstate Batteries B&P Liberator battery hand truck pic1.jpg", "author": "MobiusDaXter", "license": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Interstate_Batteries_B%26P_Liberator_battery_hand_truck_pic1.jpg"},
  {"file": "Lead-acid battery for motorcycle.jpg", "author": "Cjp24", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Lead-acid_battery_for_motorcycle.jpg"},
  {"file": "Super Start Marine RV Deep Cycle Battery.jpg", "author": "TaurusEmerald", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Super_Start_Marine_RV_Deep_Cycle_Battery.jpg"},
  {"file": "12V VRLA Gel Battery.jpg", "author": "Paxtonphan", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:12V_VRLA_Gel_Battery.jpg"},
  {"file": "Tire Changer.jpg", "author": "Flippin504", "license": "CC BY 3.0", "url": "https://commons.wikimedia.org/wiki/File:Tire_Changer.jpg"},
  {"file": "Wheel balancing.jpg", "author": "ProjectManhattan", "license": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Wheel_balancing.jpg"},
  {"file": "AirCompressorHusky.JPG", "author": "GK tramrunner229", "license": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:AirCompressorHusky.JPG"},
  {"file": "Tubeless tire plug kit from Slime - 02.jpg", "author": "Richard Masoner / Cyclelicious", "license": "CC BY-SA 2.0", "url": "https://commons.wikimedia.org/wiki/File:Tubeless_tire_plug_kit_from_Slime_-_02.jpg"},
  {"file": "Puncture-repaire-kit.jpg", "author": "Björn Appel", "license": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Puncture-repaire-kit.jpg"},
  {"file": "Schlaggewicht Typ 161 HOFMANN POWER WEIGHT.jpg", "author": "Teresa Herbert", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Schlaggewicht_Typ_161_HOFMANN_POWER_WEIGHT.jpg"},
  {"file": "Porsche Tire Pressure Gauge (9207945919).jpg", "author": "Antti", "license": "CC BY 2.0", "url": "https://commons.wikimedia.org/wiki/File:Porsche_Tire_Pressure_Gauge_(9207945919).jpg"},
  {"file": "Scissor car jack with 3 DOFs.jpg", "author": "Simiprof", "license": "CC0", "url": "https://commons.wikimedia.org/wiki/File:Scissor_car_jack_with_3_DOFs.jpg"},
  {"file": "Chainsaw gloves.JPG", "author": "Andy Dingley", "license": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Chainsaw_gloves.JPG"},
  {"file": "STP Keep Kool Rasiator treatment can.JPG", "author": "Alf van Beem", "license": "CC0", "url": "https://commons.wikimedia.org/wiki/File:STP_Keep_Kool_Rasiator_treatment_can.JPG"},
  {"file": "Original Mercon ATF Ford Motorcraft – Front.jpg", "author": "Hymn62", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Original_Mercon_ATF_Ford_Motorcraft_%E2%80%93_Front.jpg"},
  {"file": "Wako-Fuel1.jpg", "author": "Nyao148", "license": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Wako-Fuel1.jpg"},
  {"file": "WD-40 Smart Straw.JPG", "author": "ZooFari", "license": "CC BY 3.0", "url": "https://commons.wikimedia.org/wiki/File:WD-40_Smart_Straw.JPG"},
  {"file": "Coolant.jpg", "author": "Nithinhegde.mb", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Coolant.jpg"},
  {"file": "Красный антифриз. Фото А. Щекинова.jpg", "author": "Schekinov Alexey Victorovich", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D1%8B%D0%B9_%D0%B0%D0%BD%D1%82%D0%B8%D1%84%D1%80%D0%B8%D0%B7._%D0%A4%D0%BE%D1%82%D0%BE_%D0%90._%D0%A9%D0%B5%D0%BA%D0%B8%D0%BD%D0%BE%D0%B2%D0%B0.jpg"},
];

const categoryLabel = (cat) => CATEGORIES[cat].label;

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const escapeHTML = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Header: scroll state + active link ---------- */
const header = $("#header");
const toTop = $("#toTop");
const navLinks = $$(".nav__link");

const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle("is-scrolled", y > 10);
  toTop.classList.toggle("is-visible", y > 700);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach((link) => {
  const target = $(link.getAttribute("href"));
  if (target) sectionObserver.observe(target);
});

/* ---------- Mobile nav ---------- */
const nav = $("#nav");
const navToggle = $("#navToggle");

const setNav = (open) => {
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navToggle.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
};
navToggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); navToggle.focus(); } });

/* ---------- Hero: jump into the catalog with a search ---------- */
// Called from hero clicks only, after the catalog code below has run
const showInCatalog = (query) => {
  resetOilFilters();
  setFilter("oils");
  searchInput.value = query;
  heroSearch = true;
  renderProducts();
  $("#catalogToolbar").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
};

/* ---------- Oil finder: vehicle → grade → engine → matching oils ---------- */
const finder = $("#finder");
if (finder) {
  const VEHICLES = { car: "car or SUV", truck: "truck, bus or machinery", moto: "motorcycle or scooter", transmission: "automatic gearbox" };
  const ENGINES = { eco: "hybrid or fuel-saving engine", dpf: "diesel with particulate filter", old: "older or high-mileage engine" };
  const GRADE_RE = /^(\d+W-\d+|ATF|DCT|2T|4T)$/;
  const gradeStep = $("#finderGradeStep"), gradeBox = $("#finderGrade"), engineStep = $("#finderEngineStep"), result = $("#finderResult");
  const state = { vehicle: null, grade: "any", engine: "any" };

  // Only real, branded oils are recommended (the generic category items are just placeholders)
  const oilsFor = (type) => PRODUCTS.filter((p) => p.cat === "oils" && p.brand && p.type === type);
  const gradesOf = (p) => p.specs.filter((s) => GRADE_RE.test(s));
  const engineMatch = (p, engine) => {
    const text = `${p.desc} ${p.specs.join(" ")}`;
    const g = gradesOf(p)[0] || "";
    if (engine === "eco") return /hybrid|fuel-saving|fuel-efficient/i.test(text) || ["0W-16", "0W-20", "5W-20"].includes(g);
    if (engine === "dpf") return /DPF|particulate|low-ash|ACEA C\d/i.test(text);
    if (engine === "old") return /older|high-mileage|worn/i.test(text) || ["15W-40", "20W-50"].includes(g);
    return true;
  };
  const byGrade = (a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b);

  const radio = (name, value, label, checked) =>
    `<label class="finder__opt"><input type="radio" name="${name}" value="${escapeHTML(value)}"${checked ? " checked" : ""} /><span>${escapeHTML(label)}</span></label>`;

  const renderGrades = () => {
    let grades = [...new Set(oilsFor(state.vehicle).flatMap(gradesOf))].sort(byGrade);
    if (state.vehicle === "moto") grades = grades.filter((g) => /T$/.test(g));   // bikes: ask stroke type, not viscosity
    $("#finderGradeLegend").textContent = {
      transmission: "What type of gearbox is it?",
      moto: "Is the engine two-stroke or four-stroke?",
    }[state.vehicle] || "Which grade does the owner's manual ask for?";
    const labels = { ATF: "Automatic (ATF)", DCT: "Dual-clutch (DCT / DSG)", "2T": "Two-stroke (2T)", "4T": "Four-stroke (4T)" };
    gradeBox.innerHTML = radio("fGrade", "any", "Not sure", true) + grades.map((g) => radio("fGrade", g, labels[g] || g)).join("");
    gradeStep.hidden = false;
  };

  const matches = () => {
    let list = oilsFor(state.vehicle);
    if (state.grade !== "any") list = list.filter((p) => gradesOf(p).includes(state.grade));
    if (state.vehicle === "car" && state.engine !== "any") {
      const narrowed = list.filter((p) => engineMatch(p, state.engine));
      if (narrowed.length) list = narrowed;   // never narrow to nothing: keep the grade matches instead
    }
    return list;
  };

  const askText = () => {
    const bits = [VEHICLES[state.vehicle]];
    if (state.grade !== "any") bits.push(state.grade);
    if (state.vehicle === "car" && state.engine !== "any") bits.push(ENGINES[state.engine]);
    return `Hello Hamze General Trading, I need oil for my ${bits.join(", ")}. My vehicle is: `;
  };

  const renderResult = () => {
    const list = matches();
    const shown = list.slice(0, 4);
    result.innerHTML = `
      <p class="finder__count">${list.length ? `${list.length} oil${list.length === 1 ? "" : "s"} match${list.length === 1 ? "es" : ""}` : "No exact match online"}</p>
      <ul class="finder__list">${shown.map((p) => `
        <li class="finder__item" data-slug="${slugOf(p)}">
          <img src="images/products/${p.img}.jpg" alt="" width="56" height="56" loading="lazy" />
          <span class="finder__name">${escapeHTML(p.name)}<small>${escapeHTML(p.specs.join(" · "))}</small></span>
          <button type="button" class="finder__add product__cta" data-product="${escapeHTML(p.name)}">Add to cart</button>
        </li>`).join("")}
      </ul>
      <div class="finder__actions">
        ${list.length > shown.length ? `<button type="button" class="btn btn--accent" id="finderAll">See all ${list.length} in the catalog</button>` : ""}
        <a class="btn btn--wa" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(askText())}" target="_blank" rel="noopener">
          <svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg> Confirm on WhatsApp</a>
      </div>`;
    result.hidden = false;
  };

  finder.addEventListener("change", (e) => {
    const { name, value } = e.target;
    if (name === "fVehicle") {
      state.vehicle = value; state.grade = "any"; state.engine = "any";
      $$('input[name="fEngine"]', finder).forEach((r) => { r.checked = r.value === "any"; });
      renderGrades();
      engineStep.hidden = value !== "car";
    }
    if (name === "fGrade") state.grade = value;
    if (name === "fEngine") state.engine = value;
    renderResult();
  });

  finder.addEventListener("click", (e) => {
    const add = e.target.closest(".finder__add");
    if (add) return addToCart(add.dataset.product);
    if (e.target.closest("#finderAll")) {
      resetOilFilters();
      setFilter("oils");
      oilType = state.vehicle;
      searchInput.value = state.grade === "any" ? "" : state.grade;
      heroSearch = state.grade !== "any";
      renderProducts();
      $("#catalogToolbar").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  });
}

/* ---------- Hero: 3D can carousel ---------- */
const showcase = $("#showcase");
const hero = $("#home");
if (showcase) {
  const stage = $("#showcaseStage");
  const cans = $$(".can", stage);
  const nameEl = $("#canName");
  const STEP = 360 / cans.length;
  const IDLE_MS = 3500;

  let ring = 0, vel = 0, target = null;
  let dragging = false, dragX = 0, dragMoved = 0, lastMove = 0;
  let hovering = false, lastTouch = -Infinity, front = -1;
  let tilt = { x: 0, y: 0 }, tiltTarget = { x: 0, y: 0 };
  let running = false, lastT = 0;

  const mod = (n, m) => ((n % m) + m) % m;
  const frontIndex = () => mod(Math.round(-ring / STEP), cans.length);
  // Nearest ring angle that puts can i at the front
  const angleFor = (i) => { const a = -i * STEP; return ring + ((mod(a - ring + 180, 360)) - 180); };
  const touch = () => { lastTouch = performance.now(); showcase.classList.add("is-touched"); };
  const goTo = (i) => { target = angleFor(i); vel = 0; touch(); start(); };

  const setFront = (i) => {
    if (i === front) return;
    front = i;
    cans.forEach((c, n) => c.classList.toggle("is-front", n === i));
    $("#heroClock").textContent = `${String(i + 1).padStart(2, "0")} / ${String(cans.length).padStart(2, "0")}`;
    $("#heroBar").style.width = `${((i + 1) / cans.length) * 100}%`;
    nameEl.classList.add("is-swap");
    setTimeout(() => { nameEl.textContent = cans[i].dataset.product; nameEl.classList.remove("is-swap"); }, 180);
  };

  const resize = () => showcase.style.setProperty("--r", `${Math.round(showcase.clientWidth * 0.3)}px`);
  new ResizeObserver(resize).observe(showcase);

  const frame = (t) => {
    const dt = Math.min(t - lastT, 50) / 16.7; lastT = t;
    if (!dragging) {
      if (target !== null) {
        ring += (target - ring) * 0.12 * dt;
        if (Math.abs(target - ring) < 0.05) { ring = target; target = null; }
      } else if (Math.abs(vel) > 0.05) {
        ring += vel * dt; vel *= Math.pow(0.94, dt);
        if (Math.abs(vel) <= 0.05) { vel = 0; target = angleFor(frontIndex()); }
      } else if (!reduceMotion && !hovering && t - lastTouch > IDLE_MS) {
        ring -= 0.12 * dt;
      }
    }
    tilt.x += (tiltTarget.x - tilt.x) * 0.08 * dt;
    tilt.y += (tiltTarget.y - tilt.y) * 0.08 * dt;
    showcase.style.setProperty("--ring", `${ring.toFixed(2)}deg`);
    stage.style.setProperty("--tx", `${(tilt.y * -6).toFixed(2)}deg`);
    stage.style.setProperty("--ty", `${(tilt.x * 10).toFixed(2)}deg`);
    showcase.style.setProperty("--px", tilt.x.toFixed(3));
    showcase.style.setProperty("--py", tilt.y.toFixed(3));
    setFront(frontIndex());
    if (running) requestAnimationFrame(frame);
  };
  const start = () => { if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(frame); } };
  const stop = () => { running = false; };

  // Only animate while the hero is on screen and the tab is visible
  let heroVisible = true;
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; heroVisible && !document.hidden ? start() : stop(); }).observe(hero);
  document.addEventListener("visibilitychange", () => (document.hidden || !heroVisible ? stop() : start()));

  // Pointer tilt across the whole hero (mouse only)
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = hero.getBoundingClientRect();
    tiltTarget = { x: (e.clientX - r.left) / r.width * 2 - 1, y: (e.clientY - r.top) / r.height * 2 - 1 };
  });
  hero.addEventListener("pointerleave", () => { tiltTarget = { x: 0, y: 0 }; });
  showcase.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hovering = true; });
  showcase.addEventListener("pointerleave", () => { hovering = false; });

  // Drag to spin, with inertia and snap-to-can
  showcase.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragging = true; dragX = e.clientX; dragMoved = 0; vel = 0; target = null; lastMove = performance.now();
    touch();
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragX; dragX = e.clientX; dragMoved += Math.abs(dx);
    if (dragMoved > 6 && !showcase.classList.contains("is-dragging")) {
      showcase.classList.add("is-dragging");
      showcase.setPointerCapture?.(e.pointerId);
    }
    const now = performance.now();
    ring += dx * 0.4;
    vel = (dx * 0.4) / Math.max((now - lastMove) / 16.7, 1);
    lastMove = now;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false; showcase.classList.remove("is-dragging"); touch();
    setTimeout(() => { dragMoved = 0; }); // the click that ends a drag has already fired by now
    if (performance.now() - lastMove > 80) vel = 0;
    if (Math.abs(vel) <= 0.05) target = angleFor(frontIndex());
  };
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  // Click a can: bring it forward, or open it in the catalog if it's already in front
  cans.forEach((can, i) => {
    can.addEventListener("click", (e) => {
      if (dragMoved > 6) { e.preventDefault(); return; }
      i === front ? showInCatalog(can.dataset.product) : goTo(i);
    });
    can.addEventListener("focus", () => goTo(i));
  });

  $("#canPrev").addEventListener("click", () => goTo(mod(front - 1, cans.length)));
  $("#canNext").addEventListener("click", () => goTo(mod(front + 1, cans.length)));
  $("#canInfo").addEventListener("click", () => showInCatalog(cans[front].dataset.product));
  showcase.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); cans[mod(front - 1, cans.length)].focus(); }
    if (e.key === "ArrowRight") { e.preventDefault(); cans[mod(front + 1, cans.length)].focus(); }
  });

  resize();
  setFront(0);
  start();
}

/* ---------- Hero: golden motes, ripples under the showcase and an oil line at the bottom ---------- */
const oilCanvas = $("#heroOil");
if (oilCanvas && oilCanvas.getContext) {
  const ctx = oilCanvas.getContext("2d");
  const GOLD = [245, 158, 11];
  const tone = (d, a) => `rgba(${GOLD.map((v) => Math.max(0, Math.min(255, v + d))).join(", ")}, ${a})`;
  let w = 0, h = 0, sx = 0, fy = 0, fr = 0, motes = [], bubbles = [], ripples = [], lastRipple = 0, mx = 0;
  const rand = (a, b) => a + Math.random() * (b - a);

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = oilCanvas.clientWidth; h = oilCanvas.clientHeight;
    oilCanvas.width = w * dpr; oilCanvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // ripples spread from the showcase floor (same point the cans stand on)
    const sc = $("#showcase"), hr = hero.getBoundingClientRect(), vr = sc ? sc.getBoundingClientRect() : null;
    sx = vr ? vr.left - hr.left + vr.width / 2 : w * .7;
    fy = vr ? vr.top - hr.top + vr.height * .72 : h * .6;
    fr = vr ? vr.width * .55 : 200;
    motes = Array.from({ length: Math.round(Math.min(26, w / 55)) }, () => ({ x: rand(0, w), y: rand(0, h), z: rand(.2, 1), p: rand(0, 6.28) }));
    bubbles = Array.from({ length: Math.round(w / 45) }, () => ({ x: Math.random(), y: Math.random(), r: rand(1, 3.5), s: rand(.2, .7) }));
  };

  const surface = (x, t, base) =>
    base + Math.sin(x * .011 + t * 1.3) * 5 + Math.sin(x * .023 - t * 1.9) * 3
    ;

  const draw = (t) => {
    const base = h - (w < 700 ? 44 : 58);
    ctx.clearRect(0, 0, w, h);

    // floating golden motes (depth parallax with the pointer)
    for (const m of motes) {
      const x = m.x + Math.sin(m.p + t * .4) * 8 * m.z - mx * 20 * m.z, r = 1.5 + m.z * 6;
      const g = ctx.createRadialGradient(x - r * .3, m.y - r * .3, r * .1, x, m.y, r);
      g.addColorStop(0, tone(80, .5 * m.z)); g.addColorStop(.5, tone(0, .28 * m.z)); g.addColorStop(1, tone(-60, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, m.y, r, 0, Math.PI * 2); ctx.fill();
      if (!reduceMotion) { m.y -= .15 + m.z * .35; if (m.y < -10) { m.y = base; m.x = rand(0, w); } }
    }

    // ripples on the showcase floor, as if the cans stand in oil
    if (!reduceMotion && t - lastRipple > 1.3) { ripples.push({ t0: t }); lastRipple = t; }
    ripples = ripples.filter((r) => t - r.t0 < 3.9);
    for (const r of reduceMotion ? [{ t0: -1.2 }, { t0: -2.4 }] : ripples) {
      const k = (t - r.t0) / 3.9, rx = fr * (.25 + .75 * k);
      if (k < 0 || k > 1) continue; // a redraw on resize can run with an older timestamp
      ctx.strokeStyle = tone(40, .55 * (1 - k)); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(sx, fy, rx, rx * .22, 0, 0, Math.PI * 2); ctx.stroke();
    }
    const puddle = ctx.createRadialGradient(sx, fy, 0, sx, fy, fr * .8);
    puddle.addColorStop(0, tone(20, .28)); puddle.addColorStop(1, tone(0, 0));
    ctx.save(); ctx.translate(sx, fy); ctx.scale(1, .22); ctx.translate(-sx, -fy);
    ctx.fillStyle = puddle; ctx.beginPath(); ctx.arc(sx, fy, fr * .8, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    // pool with glow, gloss line and bubbles
    const body = ctx.createLinearGradient(0, base - 10, 0, h);
    body.addColorStop(0, tone(40, .9)); body.addColorStop(.4, tone(-30, .85)); body.addColorStop(1, tone(-150, .95));
    ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 10) ctx.lineTo(x, surface(x, t, base));
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, .45)"; ctx.lineWidth = 1.2; ctx.beginPath();
    for (let x = 0; x <= w; x += 10) { const y = surface(x, t, base) + 1.5; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 255, 255, .25)";
    for (const b of bubbles) {
      if (!reduceMotion) { b.y -= b.s * .004; if (b.y < 0) { b.y = 1; b.x = Math.random(); } }
      ctx.beginPath(); ctx.arc(b.x * w, base + 8 + b.y * (h - base - 8), b.r, 0, Math.PI * 2); ctx.fill();
    }
  };

  let running = false, onScreen = true;
  const tick = (ms) => { draw(reduceMotion ? 0 : ms / 1000); if (running) requestAnimationFrame(tick); };
  const run = () => {
    const should = onScreen && !document.hidden && !reduceMotion;
    if (should && !running) { running = true; requestAnimationFrame(tick); }
    if (!should) running = false;
  };
  hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; });
  new ResizeObserver(() => { size(); draw(0); }).observe(oilCanvas);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe(hero);
  document.addEventListener("visibilitychange", run);
}

/* ---------- Category tiles: live product counts ---------- */
$$(".cat-tile").forEach((tile) => {
  const n = PRODUCTS.filter((p) => p.cat === tile.dataset.filter).length;
  tile.querySelector(".cat-tile__count").textContent = `${n} product${n === 1 ? "" : "s"}`;
});

/* ---------- Brands, grouped by category ---------- */
$("#brandGroups").innerHTML = Object.values(CATEGORIES)
  .filter((c) => c.brands.length)
  .map((c) => `
    <div class="brand-group reveal">
      <p class="brand-group__title"><span>${c.step}</span>${c.label}</p>
      <ul class="brand-group__list">${c.brands.map(brandBadge).join("")}</ul>
    </div>`).join("");

/* ---------- Photo credits ---------- */
$("#photoCredits").insertAdjacentHTML("beforeend", PHOTO_CREDITS.map((c) =>
  `<li><a href="${escapeHTML(c.url)}" target="_blank" rel="noopener">${escapeHTML(c.author)}</a> (${escapeHTML(c.license)})</li>`).join(""));

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    obs.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

// Stagger siblings slightly for a natural cascade
$$(".reveal").forEach((el) => {
  const siblings = $$(":scope > .reveal", el.parentElement);
  const idx = siblings.indexOf(el);
  if (idx > 0) el.style.transitionDelay = `${Math.min(idx * 80, 400)}ms`;
  revealObserver.observe(el);
});

/* ---------- Animated counters ---------- */
const animateCount = (el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = target.toLocaleString() + suffix; return; }
  const duration = 1400;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const countObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    animateCount(entry.target);
    obs.unobserve(entry.target);
  });
}, { threshold: 0.5 });
$$("[data-count]").forEach((el) => countObserver.observe(el));

/* ---------- Product catalog ---------- */
const grid = $("#productGrid");
const emptyMsg = $("#catalogEmpty");
const searchInput = $("#productSearch");
const tabs = $$(".tab");
const tiles = $$(".cat-tile");
let activeFilter = "all";
let heroSearch = false; // search text filled in by the hero, cleared on the next category change

/* ---------- Oils sub-filters: brand and type ---------- */
const OIL_TYPES = { car: "Car oils", truck: "Truck & diesel", transmission: "Transmission & ATF", moto: "Motorcycle", grease: "Greases" };
const OIL_BRANDS = [...new Set(PRODUCTS.filter((p) => p.cat === "oils" && p.brand).map((p) => p.brand))];
const oilFilters = $("#oilFilters");
const oilBrandChips = $("#oilBrandChips");
const oilTypeChips = $("#oilTypeChips");
let oilBrand = "all", oilType = "all";

const brandMatch = (p, brand = oilBrand) => brand === "all" || p.brand === brand;
const typeMatch = (p, type = oilType) => type === "all" || p.type === type;

const chip = (group, value, label, count, active) => `
  <button type="button" class="chip${active ? " is-active" : ""}" data-group="${group}" data-value="${escapeHTML(value)}"
    aria-pressed="${active}" ${count || active ? "" : "disabled"}>${escapeHTML(label)}<span class="chip__count">${count}</span></button>`;

// Counts are faceted: brand counts respect the chosen type and vice versa
const renderOilChips = (base) => {
  oilBrandChips.innerHTML = [["all", "All brands"], ...OIL_BRANDS.map((b) => [b, b])]
    .map(([v, l]) => chip("brand", v, l, base.filter((p) => brandMatch(p, v) && typeMatch(p)).length, v === oilBrand)).join("");
  oilTypeChips.innerHTML = [["all", "All types"], ...Object.entries(OIL_TYPES)]
    .map(([v, l]) => chip("type", v, l, base.filter((p) => typeMatch(p, v) && brandMatch(p)).length, v === oilType)).join("");
};

const resetOilFilters = () => { oilBrand = "all"; oilType = "all"; };

oilFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn || btn.disabled) return;
  if (btn.dataset.group === "brand") oilBrand = btn.dataset.value;
  else oilType = btn.dataset.value;
  renderProducts();
});

/* ---------- Product links + search helpers ---------- */
const slugOf = (p) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const bySlug = (slug) => PRODUCTS.find((p) => slugOf(p) === slug);
// "5w30", "5W-30" and "5w 30" all match; every word typed must match
const squash = (t) => t.toLowerCase().replace(/[\s\-_/·.()]+/g, "");
const matches = (hay, q) => q.split(/\s+/).filter(Boolean).every((word) => squash(hay).includes(squash(word)));

const productCard = (p, i) => `
  <article class="product" style="animation-delay:${reduceMotion ? 0 : i * 50}ms" data-slug="${slugOf(p)}" data-cat="${p.cat}">
    <div class="product__media${p.brand ? "" : " product__media--photo"}" data-open>
      <img src="images/products/${p.img}.jpg" alt="${escapeHTML(p.name)}" width="600" height="450" loading="lazy" />
      <span class="product__tag">${escapeHTML(p.brand || categoryLabel(p.cat))}</span>
    </div>
    <h3><button type="button" class="product__name" data-open>${escapeHTML(p.name)}</button></h3>
    <p>${escapeHTML(p.desc)}</p>
    <ul class="product__specs">${p.specs.map((s) => `<li>${escapeHTML(s)}</li>`).join("")}</ul>
    <button class="product__cta" type="button" data-product="${escapeHTML(p.name)}">
      <svg class="icon" aria-hidden="true"><use href="#i-cart"/></svg> Add to cart
      <span class="product__qty" hidden></span>
    </button>
  </article>`;

// Tires and Batteries tabs: the brands we stock, as logos (Tires also shows the Doublestar range)
const brandStrip = $("#brandStrip");
const renderBrandStrip = () => {
  const cat = CATEGORIES[activeFilter];
  const show = activeFilter === "tires" || activeFilter === "batteries";
  brandStrip.hidden = !show;
  if (!show) return;
  const banner = activeFilter === "tires"
    ? `<img class="brand-strip__banner" src="images/brands/doublestar-range.webp" alt="Doublestar tire range for cars, SUVs and light trucks" width="1080" height="413" loading="lazy" />`
    : "";
  brandStrip.innerHTML = `${banner}
    <p class="brand-strip__label">${cat.label} brands we stock</p>
    <ul class="brand-group__list brand-strip__list">${cat.brands.map(brandBadge).join("")}</ul>`;
};

const renderProducts = () => {
  const q = searchInput.value.trim();
  const list = PRODUCTS.filter((p) => {
    const inCat = activeFilter === "all" || p.cat === activeFilter;
    // Branded items match only their own brand; generic category items match every brand we carry
    const brands = p.brand || CATEGORIES[p.cat].brands.join(" ");
    const hay = `${p.name} ${p.desc} ${p.specs.join(" ")} ${categoryLabel(p.cat)} ${brands} ${p.type ? OIL_TYPES[p.type] : ""}`;
    return inCat && (!q || matches(hay, q));
  });
  const onOils = activeFilter === "oils";
  oilFilters.hidden = !onOils;
  renderBrandStrip();
  if (onOils) renderOilChips(list);
  const shown = onOils ? list.filter((p) => brandMatch(p) && typeMatch(p)) : list;
  // Long lists start with a first page; "Show all" reveals the rest (a search always shows everything)
  const limited = !showAll && !q && shown.length > PAGE;
  grid.innerHTML = (limited ? shown.slice(0, PAGE) : shown).map(productCard).join("");
  moreBtn.hidden = !limited;
  if (limited) moreBtn.querySelector("span").textContent = `Show all ${shown.length} products`;
  syncCounts();
  emptyMsg.hidden = shown.length > 0;
  if (!shown.length) {
    // Nothing found: offer a one-tap WhatsApp question about exactly what they searched
    const ask = q ? `Hello Hamze General Trading, do you have: ${q}?` : "Hello Hamze General Trading, I'm looking for a product.";
    $("#catalogAsk").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(ask)}`;
    $("#catalogQuery").textContent = q ? `“${q}”` : "that";
  }
};

const PAGE = 12;
let showAll = false;
const moreBtn = $("#catalogMore");
moreBtn.addEventListener("click", () => { showAll = true; renderProducts(); });

const setFilter = (filter) => {
  if (filter !== activeFilter) resetOilFilters();
  if (filter !== activeFilter) showAll = false;
  activeFilter = filter;
  if (heroSearch) { searchInput.value = ""; heroSearch = false; }
  tabs.forEach((t) => {
    const on = t.dataset.filter === filter;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
  });
  tiles.forEach((t) => t.classList.toggle("is-active", t.dataset.filter === filter));
  renderProducts();
};

tabs.forEach((tab) => tab.addEventListener("click", () => setFilter(tab.dataset.filter)));

// Photo tiles filter the catalog and bring it into view
tiles.forEach((tile) => tile.addEventListener("click", () => {
  setFilter(tile.dataset.filter);
  $("#catalogToolbar").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}));

let searchTimer;
searchInput.addEventListener("input", () => {
  heroSearch = false;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderProducts, 150);
});

// Footer category links jump to a filtered catalog
$$("[data-jump]").forEach((a) => a.addEventListener("click", () => setFilter(a.dataset.jump)));

/* ---------- Cart (orders are sent on WhatsApp) ---------- */
const CART_KEY = "hamze-cart";
const cartEl = $("#cart");
const cartOverlay = $("#cartOverlay");
const cartOpenBtn = $("#cartOpen");
const cartList = $("#cartList");
const cartNote = $("#cartNote");
const toast = $("#toast");

// Storage can be unavailable (private mode, blocked site data); the cart still works for the visit
const loadCart = () => {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
};
let cart = loadCart().filter((item) => PRODUCTS.some((p) => p.name === item.name));
const saveCart = () => {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* ignore */ }
};

const cartItem = (item) => {
  const p = PRODUCTS.find((x) => x.name === item.name);
  const name = escapeHTML(item.name);
  return `
  <li class="cart-item" data-name="${name}">
    <img class="cart-item__img" src="images/products/${p.img}.jpg" alt="" width="600" height="450" />
    <div class="cart-item__main">
      <p class="cart-item__name">${name}</p>
      <p class="cart-item__cat">${escapeHTML(categoryLabel(p.cat))}</p>
      <input class="cart-item__note" type="text" value="${escapeHTML(item.note)}" placeholder="Brand, size, specs…" aria-label="Details for ${name}" />
    </div>
    <div class="cart-item__side">
      <div class="qty">
        <button type="button" data-step="-1" aria-label="Decrease ${name}"><svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg></button>
        <input type="number" min="1" max="9999" value="${item.qty}" aria-label="Quantity of ${name}" />
        <button type="button" data-step="1" aria-label="Increase ${name}"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button>
      </div>
      <button type="button" class="cart-item__remove" aria-label="Remove ${name}"><svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg></button>
    </div>
  </li>`;
};

// Badge + "in cart" counters on product cards
const syncCounts = () => {
  const total = cart.reduce((n, item) => n + item.qty, 0);
  const badge = $("#cartCount");
  badge.textContent = total;
  badge.hidden = total === 0;
  cartOpenBtn.setAttribute("aria-label", total ? `Open cart, ${total} items` : "Open cart");
  $$(".product__cta", grid).forEach((btn) => {
    const item = cart.find((x) => x.name === btn.dataset.product);
    const qty = btn.querySelector(".product__qty");
    qty.textContent = item ? item.qty : "";
    qty.hidden = !item;
  });
};

const renderCart = () => {
  cartList.innerHTML = cart.map(cartItem).join("");
  $("#cartEmpty").hidden = cart.length > 0;
  $("#cartFoot").hidden = cart.length === 0;
  syncCounts();
};

const updateCart = () => { saveCart(); renderCart(); };

let toastTimer;
const showToast = (msg) => {
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
};

const addToCart = (name, qty = 1) => {
  const item = cart.find((x) => x.name === name);
  if (item) item.qty += qty; else cart.push({ name, qty, note: "" });
  updateCart();
  showToast(qty > 1 ? `${qty} × ${name} added to cart` : `${name} added to cart`);
  cartOpenBtn.classList.remove("is-bumped");
  void cartOpenBtn.offsetWidth; // restart the bump animation
  cartOpenBtn.classList.add("is-bumped");
};

let lastFocus;
const setCart = (open) => {
  cartEl.classList.toggle("is-open", open);
  cartOverlay.classList.toggle("is-open", open);
  cartEl.setAttribute("aria-hidden", String(!open));
  cartOpenBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("cart-open", open);
  if (open) {
    lastFocus = document.activeElement;
    setTimeout(() => $("#cartClose").focus(), 50);
  } else if (lastFocus) {
    lastFocus.focus();
  }
};

cartOpenBtn.addEventListener("click", () => setCart(true));
$("#cartClose").addEventListener("click", () => setCart(false));
cartOverlay.addEventListener("click", () => setCart(false));
$("#cartBrowse").addEventListener("click", () => setCart(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && cartEl.classList.contains("is-open")) setCart(false); });

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".product__cta");
  if (btn) return addToCart(btn.dataset.product);
  const open = e.target.closest("[data-open]");
  if (open) openProduct(bySlug(open.closest(".product").dataset.slug));
});

/* ---------- Product detail sheet (deep link: #p/<slug>) ---------- */
const sheet = $("#productSheet");
const sheetBody = $("#sheetBody");
const productURL = (p) => `${location.origin}${location.pathname}#p/${slugOf(p)}`;

// Same category first, then same oil type, then same brand
const related = (p) => {
  const score = (x) => (x.type && x.type === p.type ? 2 : 0) + (x.brand && x.brand === p.brand ? 1 : 0);
  return PRODUCTS.filter((x) => x !== p && x.cat === p.cat).sort((a, b) => score(b) - score(a)).slice(0, 4);
};

const openProduct = (p, fromHash = false) => {
  if (!p) return;
  const name = escapeHTML(p.name);
  const meta = [`${CATEGORIES[p.cat].step} · ${categoryLabel(p.cat)}`, p.brand, p.type && OIL_TYPES[p.type]].filter(Boolean).map(escapeHTML).join(" · ");
  const ask = `Hello Hamze General Trading, I'd like to ask about ${p.name}.\n${productURL(p)}`;
  const rel = related(p);
  sheetBody.innerHTML = `
    <button type="button" class="sheet__close" data-close aria-label="Close"><svg class="icon" aria-hidden="true"><use href="#i-x"/></svg></button>
    <div class="sheet__media"><img src="images/products/${p.img}.jpg" alt="${name}" width="800" height="600" /></div>
    <div class="sheet__info">
      <p class="sheet__meta">${meta}</p>
      <h2 class="sheet__title" id="sheetTitle">${name}</h2>
      <p class="sheet__desc">${escapeHTML(p.desc)}</p>
      <ul class="product__specs">${p.specs.map((x) => `<li>${escapeHTML(x)}</li>`).join("")}</ul>
      <div class="sheet__buy">
        <div class="qty qty--lg">
          <button type="button" data-q="-1" aria-label="Decrease quantity"><svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg></button>
          <input type="number" min="1" max="9999" value="1" aria-label="Quantity" id="sheetQty" />
          <button type="button" data-q="1" aria-label="Increase quantity"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button>
        </div>
        <button type="button" class="btn btn--accent sheet__add" data-add><svg class="icon" aria-hidden="true"><use href="#i-cart"/></svg> <span>Add to cart</span></button>
      </div>
      <div class="sheet__links">
        <a class="sheet__link" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(ask)}" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg> Ask on WhatsApp</a>
        <button type="button" class="sheet__link" data-share><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg> <span>Share</span></button>
      </div>
      ${rel.length ? `<div class="sheet__related">
        <p class="sheet__related-title">You may also need</p>
        <div class="sheet__rel-list">${rel.map((r) => `
          <button type="button" class="rel" data-slug="${slugOf(r)}">
            <img src="images/products/${r.img}.jpg" alt="" width="600" height="450" loading="lazy" />
            <span>${escapeHTML(r.name)}</span>
          </button>`).join("")}</div>
      </div>` : ""}
    </div>`;
  sheet.dataset.slug = slugOf(p);
  if (!sheet.open) sheet.showModal();
  sheetBody.scrollTop = 0;
  if (!fromHash) history.replaceState(null, "", `#p/${slugOf(p)}`);
};

const closeProduct = () => { if (sheet.open) sheet.close(); };
sheet.addEventListener("close", () => {
  if (location.hash.startsWith("#p/")) history.replaceState(null, "", location.pathname + location.search);
});
sheet.addEventListener("click", (e) => { if (e.target === sheet) closeProduct(); }); // backdrop

sheetBody.addEventListener("click", async (e) => {
  const t = e.target;
  if (t.closest("[data-close]")) return closeProduct();
  const step = t.closest("[data-q]");
  if (step) {
    const input = $("#sheetQty");
    input.value = Math.max(1, Math.min(9999, (Number(input.value) || 1) + Number(step.dataset.q)));
    return;
  }
  const add = t.closest(".sheet__add");
  if (add) {
    if (add.classList.contains("is-done")) { closeProduct(); return setCart(true); }
    const qty = Math.max(1, Math.floor(Number($("#sheetQty").value) || 1));
    addToCart(bySlug(sheet.dataset.slug).name, qty);
    add.classList.add("is-done");
    add.querySelector("span").textContent = `Added ${qty} · View cart`;
    return;
  }
  const share = t.closest("[data-share]");
  if (share) {
    const p = bySlug(sheet.dataset.slug), url = productURL(p);
    try {
      if (navigator.share) await navigator.share({ title: p.name, text: `${p.name} at Hamze General Trading`, url });
      else { await navigator.clipboard.writeText(url); share.querySelector("span").textContent = "Link copied"; }
    } catch { /* share sheet dismissed */ }
    return;
  }
  const rel = t.closest(".rel");
  if (rel) openProduct(bySlug(rel.dataset.slug));
});

// Open from a shared link; back/forward between products
const openFromHash = () => {
  const m = location.hash.match(/^#p\/(.+)$/);
  if (m) openProduct(bySlug(decodeURIComponent(m[1])), true); else closeProduct();
};
window.addEventListener("hashchange", openFromHash);

const itemFor = (el) => cart.find((x) => x.name === el.closest(".cart-item").dataset.name);

cartList.addEventListener("click", (e) => {
  const step = e.target.closest("[data-step]");
  const remove = e.target.closest(".cart-item__remove");
  if (!step && !remove) return;
  const item = itemFor(e.target);
  if (remove || item.qty + Number(step.dataset.step) < 1) cart = cart.filter((x) => x !== item);
  else item.qty += Number(step.dataset.step);
  updateCart();
});

// Typing updates state without re-rendering, so focus stays in the field
cartList.addEventListener("input", (e) => {
  const item = itemFor(e.target);
  if (e.target.classList.contains("cart-item__note")) item.note = e.target.value;
  saveCart();
});
cartList.addEventListener("change", (e) => {
  if (e.target.type !== "number") return;
  const qty = Math.floor(Number(e.target.value));
  itemFor(e.target).qty = qty >= 1 ? Math.min(qty, 9999) : 1;
  updateCart();
});

$("#cartClear").addEventListener("click", () => {
  cart = [];
  cartNote.value = "";
  updateCart();
});

const buildOrder = () => [
  "Hello Hamze General Trading, I'd like to order:",
  "",
  ...cart.map((item, i) => `${i + 1}. ${item.name} × ${item.qty}${item.note.trim() ? ` (${item.note.trim()})` : ""}`),
  ...(cartNote.value.trim() ? ["", `Note: ${cartNote.value.trim()}`] : []),
].join("\n");

$("#cartSend").addEventListener("click", () => {
  if (!cart.length) return;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(buildOrder())}`, "_blank", "noopener");
});

renderProducts();
renderCart();
openFromHash();

/* ---------- Misc ---------- */
$("#tradeAccount").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hello Hamze General Trading, I'd like to open a trade account for my business. Business name and type: ")}`;
$("#waFab").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hello Hamze General Trading, I'd like to ask about your products.")}`;
$("#year").textContent = new Date().getFullYear();

// Installable app + offline support (browsers only allow this on https or localhost)
// (skipped on localhost so local previews always show the latest files)
if ("serviceWorker" in navigator && window.isSecureContext && location.hostname !== "localhost") {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

/* ---------- Oil range scroll story ---------- */
// Chapters follow the oil types used by the catalog sub-filters (OIL_TYPES)
const STORY = [
  { type: "car", color: [245, 158, 11], title: ["Engine oils", "for every car."],
    desc: "Synthetic, semi-synthetic and mineral motor oils from 0W-16 to 20W-50, for hybrids, daily drivers and high-mileage engines.",
    grades: ["0W-20", "5W-30", "5W-40", "10W-40"], cta: "Shop car oils",
    shelf: [{ img: "car-2", x: 2, w: 30 }, { img: "car-1", x: 34, w: 34 }, { img: "car-3", x: 68, w: 30 }] },
  { type: "truck", color: [194, 94, 12], title: ["Heavy duty,", "built to haul."],
    desc: "Diesel engine oils for trucks, buses and machinery, in 5L cans and 20L drums.",
    grades: ["10W-40", "15W-40", "20W-50", "API CI-4"], cta: "Shop truck oils",
    shelf: [{ img: "truck-1", x: 0, w: 36 }, { img: "truck-2", x: 36, w: 30 }, { img: "truck-3", x: 66, w: 34 }] },
  { type: "transmission", color: [220, 38, 38], title: ["Smooth shifts,", "every gear."],
    desc: "ATF for automatic, CVT and dual-clutch gearboxes, including fluids for Japanese and Korean cars.",
    grades: ["ATF", "DCTF", "Multi-vehicle"], cta: "Shop transmission oils",
    shelf: [{ img: "transmission-1", x: 2, w: 30 }, { img: "transmission-2", x: 34, w: 32 }, { img: "transmission-3", x: 68, w: 30 }] },
  { type: "moto", color: [190, 24, 93], title: ["Two wheels,", "full power."],
    desc: "Four-stroke and two-stroke oils for motorcycles, scooters and ATVs.",
    grades: ["4T", "2T", "10W-40"], cta: "Shop motorcycle oils",
    shelf: [{ img: "moto-1", x: 2, w: 30 }, { img: "moto-2", x: 32, w: 38 }, { img: "moto-3", x: 70, w: 29 }] },
  { type: "grease", color: [14, 116, 144], title: ["Grease that", "stays put."],
    desc: "Multi-purpose and extreme-pressure greases for bearings, chassis and machinery.",
    grades: ["Lithium", "EP2", "Multi-purpose"], cta: "Shop greases",
    shelf: [{ img: "grease-1", x: 22, w: 56, round: true }] },
];

const story = $("#range");
if (story) {
  const stage = $(".story__stage", story);
  const copy = $("#storyCopy");
  const shelf = $("#storyShelf");
  const tabsEl = $("#storyTabs");
  const num = $("#storyNum");
  const N = STORY.length;
  const pad = (i) => String(i + 1).padStart(2, "0");
  const rgb = (c, a = 1) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;
  const count = (type) => PRODUCTS.filter((p) => p.cat === "oils" && p.type === type).length;

  copy.innerHTML = STORY.map((c, i) => `
    <article class="chapter" style="--tint:${rgb(c.color)}" aria-labelledby="chapterTitle${i}">
      <p class="chapter__eyebrow"><b>${pad(i)}</b> ${escapeHTML(OIL_TYPES[c.type])} · ${count(c.type)} product${count(c.type) === 1 ? "" : "s"}</p>
      <h2 class="chapter__title" id="chapterTitle${i}"><span class="line"><span>${escapeHTML(c.title[0])}</span></span><span class="line"><span>${escapeHTML(c.title[1])}</span></span></h2>
      <p class="chapter__desc">${escapeHTML(c.desc)}</p>
      <ul class="chapter__grades">${c.grades.map((g) => `<li>${escapeHTML(g)}</li>`).join("")}</ul>
      <button type="button" class="btn btn--accent chapter__cta" data-type="${c.type}">${escapeHTML(c.cta)} <svg class="icon"><use href="#i-arrow"/></svg></button>
    </article>`).join("");

  shelf.innerHTML = STORY.map((c, i) => c.shelf.map((s, k) => `
    <div class="shelf__item${s.round ? " shelf__item--round" : ""}" data-ch="${i}" data-k="${k}" style="--x:${s.x}%;--w:${s.w}%;--tint:${rgb(c.color, .45)}">
      <img src="images/story/${s.img}.webp" alt="" loading="${i ? "lazy" : "eager"}" draggable="false" />
    </div>`).join("")).join("");

  tabsEl.innerHTML = STORY.map((c, i) => `
    <button type="button" class="story__tab" role="tab" data-ch="${i}"><span>${escapeHTML(OIL_TYPES[c.type])}</span></button>`).join("");

  const chapters = $$(".chapter", copy);
  const items = $$(".shelf__item", shelf);
  const tabBtns = $$(".story__tab", tabsEl);
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => t * t * (3 - 2 * t);

  // The chosen oil type sets the target; the stage glides there (draining one oil, pouring the next)
  let chosen = 0;
  const targetProgress = () => (chosen + .5) / N;
  const showChapter = (i) => { chosen = Math.max(0, Math.min(N - 1, i)); };

  // "Shop …" jumps into the catalog with the matching oil type pre-selected
  copy.addEventListener("click", (e) => {
    const btn = e.target.closest(".chapter__cta");
    if (!btn) return;
    setFilter("oils");
    oilType = btn.dataset.type;
    renderProducts();
    $("#catalogToolbar").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });
  tabBtns.forEach((b) => b.addEventListener("click", () => showChapter(Number(b.dataset.ch))));
  // Arrow keys move between the tabs
  tabsEl.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    showChapter(chosen + d);
    tabBtns[chosen].focus();
  });

  let p = targetProgress(), active = -1;

  const layout = () => {
    const f = p * N;                 // chapter position, e.g. 2.4 = 40% through chapter 03
    const cur = Math.min(N - 1, Math.floor(f));
    chapters.forEach((el, i) => {
      const local = f - i;
      // the next chapter starts arriving just before this one has gone, so the stage is never empty
      const inV = i === 0 ? 1 : ease(clamp01((local + .12) / .24));
      const outV = i === N - 1 ? 0 : ease(clamp01((local - .74) / .16));
      el.style.setProperty("--in", inV.toFixed(3));
      el.style.setProperty("--out", outV.toFixed(3));
      const on = i === cur;
      el.classList.toggle("is-active", on);
      el.inert = !on;
    });
    items.forEach((el) => {
      const i = Number(el.dataset.ch), k = Number(el.dataset.k);
      const local = f - i - k * .04;
      const inV = i === 0 ? 1 : ease(clamp01((local + .12) / .3));
      const outV = i === N - 1 ? 0 : ease(clamp01((local - .72 + k * .02) / .18));
      el.style.setProperty("--in", inV.toFixed(3));
      el.style.setProperty("--out", outV.toFixed(3));
      el.style.setProperty("--drift", ((local - .5) * (k - 1) * 14).toFixed(2));
    });
    tabBtns.forEach((b, i) => {
      b.style.setProperty("--p", i === cur ? 1 : 0);
      b.classList.toggle("is-active", i === chosen);   // the clicked tab, even while the stage is still gliding
      b.setAttribute("aria-selected", String(i === chosen));
    });
    if (cur !== active) { active = cur; num.textContent = pad(cur); }
  };

  /* Live oil: a pour stream fills a wavy pool in each chapter's colour, then drains before the next */
  const canvas = $("#storyLiquid");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, bubbles = [], drops = [], vel = 0, lastP = p;
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bubbles = Array.from({ length: Math.round(W / 40) }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 4, s: .2 + Math.random() * .6 }));
  };
  new ResizeObserver(size).observe(canvas);

  const liquidState = () => {
    const f = p * N, i = Math.min(N - 1, Math.floor(f)), local = f - i;
    const fill = i === 0 && local < .02 ? .02 : ease(clamp01(local / .38));
    const drain = i === N - 1 ? 0 : ease(clamp01((local - .8) / .2));
    const level = .1 + .24 * fill - .16 * drain;               // fraction of stage height
    const pour = i === 0 ? Math.max(.35, 1 - local * 2.5) : Math.sin(Math.PI * clamp01(local / .45)); // stream strength
    const next = STORY[Math.min(N - 1, i + 1)].color, c = STORY[i].color;
    const color = c.map((v, n) => Math.round(v + (next[n] - v) * drain));
    return { level, pour, color };
  };

  const surfaceY = (x, t, base, amp, sx, pour) =>
    base
    + Math.sin(x * .012 + t * 1.6) * amp
    + Math.sin(x * .027 - t * 2.3) * amp * .5
    + Math.exp(-(((x - sx) / 70) ** 2)) * Math.sin(t * 9) * 6 * pour;

  const draw = (t) => {
    const { level, pour, color } = liquidState();
    const base = H * (1 - level);
    const amp = 5 + Math.min(vel * 900, 14);
    const sx = W * (W < 900 ? .5 : .74);
    ctx.clearRect(0, 0, W, H);

    // glow behind the pool
    const glow = ctx.createRadialGradient(sx, base, 10, sx, base, W * .6);
    glow.addColorStop(0, rgb(color, .28)); glow.addColorStop(1, rgb(color, 0));
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    // pour stream from the top, wobbling slightly
    if (pour > .02) {
      const sw = 4 + 18 * pour;
      const g = ctx.createLinearGradient(sx - sw, 0, sx + sw, 0);
      g.addColorStop(0, rgb(color, .55)); g.addColorStop(.35, rgb(color.map((v) => Math.min(255, v + 70)), .95)); g.addColorStop(1, rgb(color, .6));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(sx - sw * .6, 0);
      for (let y = 0; y <= base; y += 12) ctx.lineTo(sx - sw / 2 + Math.sin(y * .03 + t * 6) * 2 * pour - (y / base) * sw * .1, y);
      for (let y = base; y >= 0; y -= 12) ctx.lineTo(sx + sw / 2 + Math.sin(y * .03 + t * 6 + 1) * 2 * pour + (y / base) * sw * .1, y);
      ctx.closePath(); ctx.fill();
      if (!reduceMotion && Math.random() < pour * .9) {
        drops.push({ x: sx, y: base, vx: (Math.random() - .5) * 5, vy: -2 - Math.random() * 4 * pour, r: 1.5 + Math.random() * 3 });
      }
    }

    // pool body
    const body = ctx.createLinearGradient(0, base - 20, 0, H);
    body.addColorStop(0, rgb(color.map((v) => Math.min(255, v + 40)), .92));
    body.addColorStop(.35, rgb(color, .85));
    body.addColorStop(1, rgb(color.map((v) => v * .35), .95));
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 10) ctx.lineTo(x, surfaceY(x, t, base, amp, sx, pour));
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();

    // glossy surface line
    ctx.strokeStyle = "rgba(255, 255, 255, .45)"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 10) { const y = surfaceY(x, t, base, amp, sx, pour) + 2; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();

    // bubbles rising inside the pool
    ctx.fillStyle = "rgba(255, 255, 255, .22)";
    for (const b of bubbles) {
      if (!reduceMotion) { b.y -= b.s * .003; if (b.y < 0) { b.y = 1; b.x = Math.random(); } }
      const by = base + 14 + b.y * (H - base - 14);
      ctx.beginPath(); ctx.arc(b.x * W, by, b.r, 0, Math.PI * 2); ctx.fill();
    }

    // splash droplets
    ctx.fillStyle = rgb(color.map((v) => Math.min(255, v + 60)), .9);
    drops = drops.filter((d) => (d.vy += .25, d.x += d.vx, d.y += d.vy, d.y < base + 4));
    for (const d of drops) { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill(); }
  };

  // One loop, only while the section is on screen
  let running = false;
  const frame = (ms) => {
    const target = targetProgress();
    p = reduceMotion ? target : p + (target - p) * .12;
    if (Math.abs(target - p) < .0001) p = target;
    vel = vel * .9 + Math.abs(p - lastP) * .1; lastP = p;
    layout();
    draw(reduceMotion ? 0 : ms / 1000);
    if (running) requestAnimationFrame(frame);
  };
  let onScreen = false;
  const run = () => {
    const should = onScreen && !document.hidden;
    if (should && !running) { running = true; requestAnimationFrame(frame); }
    if (!should) running = false;
  };
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe(story);
  document.addEventListener("visibilitychange", run);
  size();
  layout();
}

/* ---------- Email links ----------
   Many computers have no mail app set up, so a mailto: link does nothing.
   On computers, open a new Gmail message instead; phones keep mailto:. */
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
    const to = a.getAttribute("href").slice(7);
    a.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to);
    a.target = "_blank";
    a.rel = "noopener";
  });
}
