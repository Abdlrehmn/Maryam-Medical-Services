# Adding product and category photos

The site shows an illustrated placeholder until a photo exists. To add real photos:

1. Save the image as **`public/products/<product-slug>.webp`** (categories: `public/categories/<category-slug>.webp`).
2. Run **`npm run images`** (links every file it finds).
3. Run `npm run dev` and check the page. Commit the new files.

No code changes are needed. A product with no photo keeps its placeholder.

## Image specification (for a consistent, high-quality look)

- Ratio **4:3**, about **1600 x 1200 px** (minimum 1200 x 900).
- Format **WebP** (quality about 80), ideally **under 200 KB**. Free tools: squoosh.app, or `sharp`.
- Plain white or light grey background, product centered, same angle and lighting across the catalog.
- Product only: no logos of other companies, no people's faces, no patient data.
- File name must exactly match the slug (lowercase, hyphens).

## Where to get images (licensing matters)

Do not copy pictures from Google Images or other suppliers' sites. Use one of:
- Photos you take yourself of stock you hold.
- Manufacturer or distributor press images, with written permission.
- Paid stock libraries (Shutterstock, Adobe Stock, Alamy).
- Openly licensed images (Wikimedia Commons, Pexels). Check each license, and add credit where it requires attribution.

## Product slugs (66)

Refurbished Equipment: refurbished-equipment-inquiry (Refurbished Patient Monitor), refurbished-defibrillator, refurbished-anaesthesia-machine, refurbished-ultrasound-scanner
Medical Equipment: vital-signs-monitor, infusion-pump, syringe-pump, ecg-machine, pulse-oximeter, nebulizer, suction-machine
Operation Theatre: autoclave, operation-theatre-light, electrosurgical-unit, anaesthesia-machine, operating-table
ICU: bipap-mask, patient-body-warmer, capnography-monitor, icu-ventilator, defibrillator, multipara-patient-monitor
NICU: phototherapy-light, infant-incubator, neonatal-radiant-warmer, neonatal-cpap-system
Dialysis: dialysis-equipment-inquiry (Dialysis Machine), dialysis-chair, hemodialysis-bloodline-set, dialyzer
Gynaecology: ultrasound-machine, fetal-doppler, ctg-machine, colposcope, gynaecology-examination-table
Radiology: x-ray-machine, portable-x-ray-unit, c-arm-imaging-system, lead-apron, x-ray-film-viewer
Wards: ward-bed, patient-trolley, wheelchair, iv-stand, bedside-cabinet, oxygen-cylinder-trolley
Patient Home Care: home-care-monitor, oxygen-concentrator, blood-pressure-monitor, glucometer, cpap-machine
Parts and Accessories: etco2-probe, skin-temperature-probe, spo2-probe-sensor, ecg-leads, oxygen-sensor, ventilator-flow-sensor, blood-pressure-cuff, ventilator-breathing-circuit
General and Surgical Disposables: surgical-gloves, nylon-gloves, disposable-syringes, iv-cannula, surgical-face-masks, urine-catheter, iv-infusion-set, examination-gloves

## Category slugs (12)

refurbished-equipment, medical-equipment, operation-theatre-equipment, icu-equipment, nicu-equipment, dialysis-equipment, gynaecology-equipment, radiology-equipment, wards, patient-home-care, parts-accessories, general-surgical-disposables

## Tip

Photograph or source the **featured** products first: surgical-gloves, bipap-mask, spo2-probe-sensor, ecg-leads, x-ray-machine, ultrasound-machine, vital-signs-monitor. They appear on the home page.
