export type EquipmentGlyph =
  | "refurbished"
  | "medical"
  | "theatre"
  | "icu"
  | "nicu"
  | "dialysis"
  | "gynaecology"
  | "radiology"
  | "ward"
  | "home-care"
  | "parts"
  | "disposables";

export type ProductType = "equipment" | "disposable" | "part" | "accessory";

export type CatalogCategory = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  intro: string;
  glyph: EquipmentGlyph;
};

export type SampleProduct = {
  slug: string;
  name: string;
  categorySlug: string;
  type: ProductType;
  description: string;
  featured: boolean;
  imageLabel: string;
};

export const categories: CatalogCategory[] = [
  { slug: "refurbished-equipment", name: "Refurbished Equipment", shortName: "Refurbished", glyph: "refurbished", description: "Explore equipment examples that may be discussed as refurbished sourcing requests. Item condition, service history, configuration and availability must be confirmed individually.", intro: "Share the equipment type, preferred configuration and facility requirements. MMS can confirm whether a suitable refurbished option can be sourced for your request." },
  { slug: "medical-equipment", name: "Medical Equipment", shortName: "Medical equipment", glyph: "medical", description: "A broad starting point for medical equipment requirements across clinical facilities. Product examples are illustrative and do not confirm a specific model or stock position.", intro: "Use this category to start a conversation about equipment needs. Confirm intended setting, configuration and relevant product documentation before procurement." },
  { slug: "operation-theatre-equipment", name: "Operation Theatre Equipment", shortName: "Operation theatre", glyph: "theatre", description: "Equipment examples for operation theatre procurement discussions. Compatibility, configuration and availability depend on the specific requirement.", intro: "Describe the theatre environment and equipment requirement so MMS can clarify the information needed for a sourcing discussion." },
  { slug: "icu-equipment", name: "ICU Equipment", shortName: "ICU", glyph: "icu", description: "A sample category for critical care equipment and related requirements. No clinical performance, suitability or availability claims are made here.", intro: "For critical care requests, share the intended configuration and compatible systems. Product details and sourcing options require confirmation." },
  { slug: "nicu-equipment", name: "NICU Equipment", shortName: "NICU", glyph: "nicu", description: "Illustrative equipment types for neonatal care environments. Specifications and suitability are not provided in this sample catalog.", intro: "Share the equipment type and facility requirements. Confirm specifications, compatibility and clinical suitability with the appropriate manufacturer or qualified team." },
  { slug: "dialysis-equipment", name: "Dialysis Equipment", shortName: "Dialysis", glyph: "dialysis", description: "A place to outline dialysis-related equipment needs. Product options, compatibility and current availability have not been verified.", intro: "Tell MMS what equipment or accessory you are seeking and what system it needs to work with. Specific compatibility must be confirmed before ordering." },
  { slug: "gynaecology-equipment", name: "Gynaecology Equipment", shortName: "Gynaecology", glyph: "gynaecology", description: "Example equipment types for gynaecology and related clinical departments, shown to help visitors begin a procurement inquiry.", intro: "Use the inquiry process to describe the equipment, preferred configuration and intended facility setting. Product specifications remain subject to confirmation." },
  { slug: "radiology-equipment", name: "Radiology Equipment", shortName: "Radiology", glyph: "radiology", description: "A sample directory for imaging and radiology equipment requirements. Installation, room planning and technical details are not represented as confirmed services.", intro: "Radiology requests can involve system and site requirements. Share the scope of your inquiry and confirm technical information with the relevant supplier." },
  { slug: "wards", name: "Wards", shortName: "Wards", glyph: "ward", description: "A starting point for equipment and supply requirements in ward environments, from common equipment types to associated accessories.", intro: "Outline the ward setting, requested items and quantities. MMS can confirm which sourcing options are available for the specific request." },
  { slug: "patient-home-care", name: "Patient Home Care", shortName: "Home care", glyph: "home-care", description: "Illustrative equipment and accessory types often discussed for home-care procurement. No item is confirmed for clinical use or current availability.", intro: "Describe the product type and any compatibility questions. Confirm intended use and suitability with an appropriate healthcare professional." },
  { slug: "parts-accessories", name: "Parts & Accessories", shortName: "Parts & accessories", glyph: "parts", description: "Example probes, sensors, leads and related accessories. Model compatibility is essential and must be confirmed before procurement.", intro: "Include the equipment make, model and part reference when available. The examples below do not guarantee compatibility or stock." },
  { slug: "general-surgical-disposables", name: "General & Surgical Disposable", shortName: "Disposables", glyph: "disposables", description: "Illustrative disposable product types for general and surgical supply discussions. Specifications, packaging and availability are not confirmed.", intro: "Share the product type, required specification and quantity. MMS must confirm the exact item and current availability before any order." },
];

export const productTypes: { value: ProductType; label: string }[] = [
  { value: "equipment", label: "Equipment" },
  { value: "disposable", label: "Disposables" },
  { value: "part", label: "Parts" },
  { value: "accessory", label: "Accessories" },
];

const productSeed: Omit<SampleProduct, "description" | "imageLabel">[] = [
  { slug: "refurbished-equipment-inquiry", name: "Refurbished Patient Monitor", categorySlug: "refurbished-equipment", type: "equipment", featured: false },
  { slug: "surgical-gloves", name: "Surgical Gloves", categorySlug: "general-surgical-disposables", type: "disposable", featured: true },
  { slug: "nylon-gloves", name: "Nylon Gloves", categorySlug: "general-surgical-disposables", type: "disposable", featured: false },
  { slug: "bipap-mask", name: "BIPAP Mask", categorySlug: "icu-equipment", type: "accessory", featured: true },
  { slug: "etco2-probe", name: "ETCO2 Probe", categorySlug: "parts-accessories", type: "part", featured: false },
  { slug: "skin-temperature-probe", name: "Skin Temperature Probe", categorySlug: "parts-accessories", type: "part", featured: false },
  { slug: "spo2-probe-sensor", name: "SpO2 Probe Sensor", categorySlug: "parts-accessories", type: "part", featured: true },
  { slug: "ecg-leads", name: "ECG Leads", categorySlug: "parts-accessories", type: "accessory", featured: true },
  { slug: "oxygen-sensor", name: "Oxygen Sensor", categorySlug: "parts-accessories", type: "part", featured: false },
  { slug: "ventilator-flow-sensor", name: "Ventilator Flow Sensor", categorySlug: "parts-accessories", type: "part", featured: false },
  { slug: "patient-body-warmer", name: "Patient Body Warmer", categorySlug: "icu-equipment", type: "equipment", featured: false },
  { slug: "x-ray-machine", name: "X-ray Machine", categorySlug: "radiology-equipment", type: "equipment", featured: true },
  { slug: "ultrasound-machine", name: "Ultrasound Machine", categorySlug: "gynaecology-equipment", type: "equipment", featured: true },
  { slug: "autoclave", name: "Autoclave", categorySlug: "operation-theatre-equipment", type: "equipment", featured: false },
  { slug: "capnography-monitor", name: "Capnography Monitor", categorySlug: "icu-equipment", type: "equipment", featured: false },
  { slug: "vital-signs-monitor", name: "Vital Signs Monitor", categorySlug: "medical-equipment", type: "equipment", featured: true },
  { slug: "phototherapy-light", name: "Phototherapy Light", categorySlug: "nicu-equipment", type: "equipment", featured: false },
  { slug: "dialysis-equipment-inquiry", name: "Dialysis Machine", categorySlug: "dialysis-equipment", type: "equipment", featured: false },
  { slug: "ward-bed", name: "Ward Bed", categorySlug: "wards", type: "equipment", featured: false },
  { slug: "home-care-monitor", name: "Home Care Monitor", categorySlug: "patient-home-care", type: "equipment", featured: false },
  { slug: "refurbished-defibrillator", name: "Refurbished Defibrillator", categorySlug: "refurbished-equipment", type: "equipment", featured: false },
  { slug: "refurbished-anaesthesia-machine", name: "Refurbished Anaesthesia Machine", categorySlug: "refurbished-equipment", type: "equipment", featured: false },
  { slug: "refurbished-ultrasound-scanner", name: "Refurbished Ultrasound Scanner", categorySlug: "refurbished-equipment", type: "equipment", featured: false },
  { slug: "infusion-pump", name: "Infusion Pump", categorySlug: "medical-equipment", type: "equipment", featured: false },
  { slug: "syringe-pump", name: "Syringe Pump", categorySlug: "medical-equipment", type: "equipment", featured: false },
  { slug: "ecg-machine", name: "ECG Machine", categorySlug: "medical-equipment", type: "equipment", featured: false },
  { slug: "pulse-oximeter", name: "Pulse Oximeter", categorySlug: "medical-equipment", type: "equipment", featured: false },
  { slug: "nebulizer", name: "Nebulizer", categorySlug: "medical-equipment", type: "equipment", featured: false },
  { slug: "suction-machine", name: "Suction Machine", categorySlug: "medical-equipment", type: "equipment", featured: false },
  { slug: "operation-theatre-light", name: "Operation Theatre Light", categorySlug: "operation-theatre-equipment", type: "equipment", featured: false },
  { slug: "electrosurgical-unit", name: "Electrosurgical Unit", categorySlug: "operation-theatre-equipment", type: "equipment", featured: false },
  { slug: "anaesthesia-machine", name: "Anaesthesia Machine", categorySlug: "operation-theatre-equipment", type: "equipment", featured: false },
  { slug: "operating-table", name: "Operating Table", categorySlug: "operation-theatre-equipment", type: "equipment", featured: false },
  { slug: "icu-ventilator", name: "ICU Ventilator", categorySlug: "icu-equipment", type: "equipment", featured: false },
  { slug: "defibrillator", name: "Defibrillator", categorySlug: "icu-equipment", type: "equipment", featured: false },
  { slug: "multipara-patient-monitor", name: "Multipara Patient Monitor", categorySlug: "icu-equipment", type: "equipment", featured: false },
  { slug: "infant-incubator", name: "Infant Incubator", categorySlug: "nicu-equipment", type: "equipment", featured: false },
  { slug: "neonatal-radiant-warmer", name: "Neonatal Radiant Warmer", categorySlug: "nicu-equipment", type: "equipment", featured: false },
  { slug: "neonatal-cpap-system", name: "Neonatal CPAP System", categorySlug: "nicu-equipment", type: "equipment", featured: false },
  { slug: "dialysis-chair", name: "Dialysis Chair", categorySlug: "dialysis-equipment", type: "equipment", featured: false },
  { slug: "hemodialysis-bloodline-set", name: "Hemodialysis Bloodline Set", categorySlug: "dialysis-equipment", type: "disposable", featured: false },
  { slug: "dialyzer", name: "Dialyzer", categorySlug: "dialysis-equipment", type: "disposable", featured: false },
  { slug: "fetal-doppler", name: "Fetal Doppler", categorySlug: "gynaecology-equipment", type: "equipment", featured: false },
  { slug: "ctg-machine", name: "CTG Machine", categorySlug: "gynaecology-equipment", type: "equipment", featured: false },
  { slug: "colposcope", name: "Colposcope", categorySlug: "gynaecology-equipment", type: "equipment", featured: false },
  { slug: "gynaecology-examination-table", name: "Gynaecology Examination Table", categorySlug: "gynaecology-equipment", type: "equipment", featured: false },
  { slug: "portable-x-ray-unit", name: "Portable X-ray Unit", categorySlug: "radiology-equipment", type: "equipment", featured: false },
  { slug: "c-arm-imaging-system", name: "C-arm Imaging System", categorySlug: "radiology-equipment", type: "equipment", featured: false },
  { slug: "lead-apron", name: "Lead Apron", categorySlug: "radiology-equipment", type: "accessory", featured: false },
  { slug: "x-ray-film-viewer", name: "X-ray Film Viewer", categorySlug: "radiology-equipment", type: "accessory", featured: false },
  { slug: "patient-trolley", name: "Patient Trolley", categorySlug: "wards", type: "equipment", featured: false },
  { slug: "wheelchair", name: "Wheelchair", categorySlug: "wards", type: "equipment", featured: false },
  { slug: "iv-stand", name: "IV Stand", categorySlug: "wards", type: "accessory", featured: false },
  { slug: "bedside-cabinet", name: "Bedside Cabinet", categorySlug: "wards", type: "equipment", featured: false },
  { slug: "oxygen-cylinder-trolley", name: "Oxygen Cylinder Trolley", categorySlug: "wards", type: "accessory", featured: false },
  { slug: "oxygen-concentrator", name: "Oxygen Concentrator", categorySlug: "patient-home-care", type: "equipment", featured: false },
  { slug: "blood-pressure-monitor", name: "Blood Pressure Monitor", categorySlug: "patient-home-care", type: "equipment", featured: false },
  { slug: "glucometer", name: "Glucometer", categorySlug: "patient-home-care", type: "equipment", featured: false },
  { slug: "cpap-machine", name: "CPAP Machine", categorySlug: "patient-home-care", type: "equipment", featured: false },
  { slug: "blood-pressure-cuff", name: "Blood Pressure Cuff", categorySlug: "parts-accessories", type: "accessory", featured: false },
  { slug: "ventilator-breathing-circuit", name: "Ventilator Breathing Circuit", categorySlug: "parts-accessories", type: "accessory", featured: false },
  { slug: "disposable-syringes", name: "Disposable Syringes", categorySlug: "general-surgical-disposables", type: "disposable", featured: false },
  { slug: "iv-cannula", name: "IV Cannula", categorySlug: "general-surgical-disposables", type: "disposable", featured: false },
  { slug: "surgical-face-masks", name: "Surgical Face Masks", categorySlug: "general-surgical-disposables", type: "disposable", featured: false },
  { slug: "urine-catheter", name: "Urine Catheter", categorySlug: "general-surgical-disposables", type: "disposable", featured: false },
  { slug: "iv-infusion-set", name: "IV Infusion Set", categorySlug: "general-surgical-disposables", type: "disposable", featured: false },
  { slug: "examination-gloves", name: "Examination Gloves", categorySlug: "general-surgical-disposables", type: "disposable", featured: false },
];

export const products: SampleProduct[] = productSeed.map((product) => ({
  ...product,
  description: `${product.name} example for ${categories.find((category) => category.slug === product.categorySlug)?.name} inquiries. Specifications and availability are not yet confirmed.`,
  imageLabel: product.name,
}));

export const featuredProducts = products.filter((product) => product.featured);
export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);
export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getProductsForCategory = (slug: string) => products.filter((product) => product.categorySlug === slug);

export const serviceAreas = [
  { title: "Medical equipment supply", description: "Discuss equipment requirements for clinical and healthcare facilities, with sourcing details confirmed for each inquiry.", glyph: "equipment" },
  { title: "New equipment procurement", description: "Share preferred product types and configuration needs for a new equipment sourcing conversation.", glyph: "procurement" },
  { title: "Refurbished equipment options", description: "Ask about refurbished sourcing possibilities. Condition, service history and any applicable terms must be verified for each item.", glyph: "refurbished" },
  { title: "Parts, accessories and consumables", description: "Identify the equipment and part references involved so compatibility can be checked before a sourcing decision.", glyph: "parts" },
  { title: "Equipment consultation", description: "Organize your requirements and questions for a discussion with MMS. Any technical advice or product suitability must be confirmed by qualified sources.", glyph: "consultation" },
  { title: "Facility requirements", description: "Describe a department or facility requirement and the equipment types you are exploring.", glyph: "facility" },
  { title: "Installation coordination", description: "Coordination may be discussed where applicable; availability and scope require confirmation before engagement.", glyph: "coordination" },
  { title: "Maintenance and after-sales support", description: "Ask MMS whether support is available for a particular product. No maintenance or warranty coverage is assumed by this site.", glyph: "support" },
];

export const faqs = [
  { group: "Products", question: "Are the items shown confirmed MMS stock?", answer: "No. Product names and imagery on this frontend preview are illustrative catalog examples. Current inventory and availability have not been confirmed." },
  { group: "Products", question: "Can you provide technical specifications?", answer: "Specifications have not been supplied for these examples. Contact MMS with the item name and any model reference so the relevant details can be confirmed." },
  { group: "Equipment procurement", question: "What information should I include in an inquiry?", answer: "Include the product type, intended facility setting, quantity, preferred configuration and any make, model or compatibility references you already have." },
  { group: "Equipment procurement", question: "Can MMS help identify equipment options?", answer: "You can outline your requirement for a sourcing discussion. Specific options and the support available must be confirmed by MMS." },
  { group: "Refurbished equipment", question: "How can I confirm the condition of refurbished equipment?", answer: "Ask for item-specific condition, configuration, service history and any supporting documentation. This site does not make inspection, warranty or certification claims." },
  { group: "Refurbished equipment", question: "Is refurbished equipment always available?", answer: "No availability is confirmed on this preview. Ask MMS about the specific item and confirm the current sourcing position." },
  { group: "Quotations", question: "How do I request a quotation?", answer: "Use the request form to send the product, quantity and facility details. MMS will use the information to respond. A submitted request does not confirm price, availability or delivery." },
  { group: "Quotations", question: "Do you publish prices online?", answer: "No prices are shown in this sample catalog. Ask MMS to confirm a quotation for a specific, verified item." },
  { group: "Delivery", question: "What delivery arrangements are available?", answer: "Delivery timing, destinations and arrangements have not been confirmed on this website. Confirm these details directly with MMS before ordering." },
  { group: "Support", question: "Is installation or maintenance available?", answer: "These services may be discussed, but their operational availability and scope have not been verified. Confirm them for the specific product and request." },
  { group: "General inquiries", question: "Can I ask about a part or accessory by model number?", answer: "Yes. Include the equipment make, model and part reference if available. Compatibility must be confirmed before any purchase." },
  { group: "General inquiries", question: "Where are the MMS office and contact details?", answer: "Verified phone, email, address, business hours and WhatsApp details have not yet been supplied for this preview." },
];

export type BrandPlaceholderKind = "profile" | "logo" | "association";

export const brandPlaceholders = Array.from({ length: 6 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  const kind: BrandPlaceholderKind = (["profile", "logo", "association"] as const)[index % 3];
  const labels: Record<BrandPlaceholderKind, string> = {
    profile: "Manufacturer profile slot",
    logo: "Brand artwork slot",
    association: "Product association slot",
  };
  return {
    id: `brand-slot-${number}`,
    kind,
    name: `${labels[kind]} ${number}`,
    label: "Illustrative placeholder — no brand affiliation implied",
  };
});
