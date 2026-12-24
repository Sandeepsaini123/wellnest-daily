// Generates clean flat editorial illustrations into /public/images (interim art).
// Replace any file with a real photo (see public/images/README.md). Run: node scripts/generate-images.mjs
import fs from "fs";
const G = "#5F8A6B",
  D = "#3F6650";
const M = {
  bowl: (a, b) =>
    `<ellipse cx="600" cy="600" rx="340" ry="30" fill="#0001"/><circle cx="470" cy="370" r="75" fill="${a}"/><circle cx="600" cy="335" r="85" fill="${b}"/><circle cx="735" cy="370" r="72" fill="#E9B44C"/><path d="M520 300q70-150 190-125-20 120-190 125z" fill="${G}"/><path d="M270 400h660a330 300 0 0 1-660 0z" fill="#fff"/><path d="M270 400h660" stroke="${D}" stroke-width="10"/>`,
  plate: (a, b) =>
    `<circle cx="600" cy="375" r="290" fill="#fff"/><circle cx="600" cy="375" r="250" fill="#F4F1EA"/><path d="M600 135a240 240 0 0 0 0 480z" fill="${G}"/><path d="M600 135a240 240 0 0 1 240 240H600z" fill="${a}"/><path d="M840 375a240 240 0 0 1-240 240V375z" fill="${b}"/><circle cx="520" cy="300" r="26" fill="#8DB598"/><circle cx="500" cy="440" r="30" fill="#8DB598"/>`,
  glass: (a, b) =>
    `<path d="M470 170h260l-30 480H500z" fill="#fff" opacity=".85"/><path d="M478 270h244l-24 380H502z" fill="${a}" opacity=".85"/><circle cx="740" cy="250" r="60" fill="${b}"/><circle cx="740" cy="250" r="42" fill="#fff" opacity=".5"/><path d="M420 240q40-80 100-40-30 60-100 40zM690 130q50-60 90-10-40 40-90 10z" fill="${G}"/><circle cx="560" cy="200" r="16" fill="#fff" opacity=".7"/>`,
  smoothie: (a) =>
    `<path d="M480 200h240l-30 450H510z" fill="#fff" opacity=".85"/><path d="M488 280h224l-22 370H510z" fill="${a}"/><path d="M640 90l30 190" stroke="${D}" stroke-width="16" stroke-linecap="round"/><circle cx="800" cy="520" r="55" fill="#8DB598"/><circle cx="380" cy="560" r="45" fill="#B3417F"/><path d="M330 480q50-90 110-40" stroke="${G}" stroke-width="18" fill="none"/>`,
  walk: (a) =>
    `<circle cx="900" cy="170" r="80" fill="#F2D08A"/><path d="M0 520q250-160 520-40t680-30v300H0z" fill="#B9D3BF"/><path d="M0 620q350-120 700-40t500-20v190H0z" fill="${a}"/><path d="M420 750q120-200 210-270 20 90 120 270z" fill="#F1E6D6"/><circle cx="600" cy="300" r="34" fill="${D}"/><path d="M600 340v130M600 380l-50 60M600 380l55 40M600 470l-45 90M600 470l50 85" stroke="${D}" stroke-width="16" stroke-linecap="round" fill="none"/>`,
  ear: (a) =>
    `<path d="M520 300c0-120 210-140 260 20 40 120-60 170-90 230-25 55-105 60-130 5" stroke="${D}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M590 320c0-50 100-60 120 0 15 50-40 80-50 120" stroke="${a}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M410 300q-50 80 0 160M350 260q-100 120 0 240" stroke="${G}" stroke-width="14" fill="none" stroke-linecap="round"/>`,
  care: (a) =>
    `<rect x="300" y="330" width="600" height="230" rx="30" fill="#fff"/><rect x="300" y="400" width="600" height="26" fill="${a}"/><rect x="300" y="470" width="600" height="26" fill="${a}"/><rect x="380" y="220" width="180" height="110" rx="40" fill="#8DB598"/><circle cx="740" cy="270" r="50" fill="#fff"/><circle cx="740" cy="270" r="30" fill="${a}"/>`,
  brush: (a) =>
    `<g transform="rotate(-25 600 400)"><rect x="330" y="360" width="440" height="50" rx="25" fill="${G}"/><rect x="740" y="330" width="130" height="110" rx="20" fill="${D}"/><path d="M750 330v-40M785 330v-45M820 330v-40M855 330v-35" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g><path d="M340 560c40-30 70 5 80 5s40-35 80-5c40 30 20 110 5 160s-25 80-45 80-20-70-40-70-20 70-40 70-30-30-45-80-25-130 5-160z" fill="#fff" transform="translate(500 -140)"/>`,
  tooth: () =>
    `<path d="M420 220c70-50 130 10 180 10s110-60 180-10c70 50 40 190 15 290s-35 190-80 190-35-150-75-150-30 150-75 150-55-90-80-190-30-240-65-290z" fill="#fff"/><path d="M500 300q40-50 90-30" stroke="${G}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".5"/><circle cx="900" cy="200" r="16" fill="#F2D08A"/><path d="M900 150v-30M900 250v30M850 200h-30M950 200h30" stroke="#F2D08A" stroke-width="8" stroke-linecap="round"/>`,
  cup: (a) =>
    `<path d="M380 330h330v170q0 130-165 130T380 500z" fill="#fff"/><path d="M710 380h50q60 0 60 70t-110 70" stroke="#fff" stroke-width="30" fill="none"/><path d="M450 300q-30-60 0-110M540 300q-30-60 0-130M630 300q-30-60 0-110" stroke="${a}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/><rect x="380" y="330" width="330" height="60" fill="${a}" opacity=".85"/><circle cx="900" cy="560" r="45" fill="#B3417F"/><circle cx="830" cy="600" r="38" fill="#7E3B8A"/>`,
  sock: (a) =>
    `<path d="M500 140h200v290l140 100q45 40 0 100l-70 50H450V330z" fill="#fff"/><path d="M500 140h200v70H500z" fill="${a}"/><path d="M500 250h200M500 290h200" stroke="${a}" stroke-width="10"/><rect x="250" y="600" width="260" height="70" rx="30" fill="#8DB598"/><circle cx="950" cy="560" r="60" fill="#fff"/><circle cx="950" cy="560" r="35" fill="${a}"/>`,
  nail: (a) =>
    `<g transform="rotate(-20 600 380)"><rect x="380" y="330" width="380" height="50" rx="25" fill="${D}"/><rect x="380" y="400" width="380" height="50" rx="25" fill="${G}"/><circle cx="770" cy="365" r="46" fill="${a}"/></g><rect x="360" y="580" width="480" height="60" rx="28" fill="#fff"/><path d="M400 610h400" stroke="${a}" stroke-width="10" stroke-dasharray="14 14"/>`,
};
const list = [
  ["gut-health-digestion", "bowl", "#DDEBDD", "#D9773F", "#B3417F"],
  ["fiber-rich-foods", "plate", "#F3EAD8", "#E9B44C", "#C98A5B"],
  ["gut-hydration-glass", "glass", "#E4EFEA", "#9CCBC0", "#F2B84B"],
  ["walking-after-meals", "walk", "#E9F0E6", "#A8C9AF"],
  ["healthy-morning-drink", "glass", "#F6EBCB", "#F2D08A", "#F2B84B"],
  ["fruit-infused-water", "glass", "#E7F0EC", "#F0A08A", "#F4C95D"],
  ["green-smoothie", "smoothie", "#E3EDE5", "#8DB598"],
  ["balanced-meal-weight", "plate", "#F1E6D6", "#D9773F", "#E9B44C"],
  ["ear-care-everyday", "ear", "#E4EAF0", "#7FA8C9"],
  ["safe-ear-hygiene", "care", "#EAF0F3", "#7FA8C9"],
  ["hearing-wellness", "ear", "#EFEBE3", "#B9946B"],
  ["teeth-oral-care", "brush", "#E9F1EC", "#7FB3A0"],
  ["stain-foods-drinks", "cup", "#F1E6D6", "#B9946B"],
  ["healthy-smile", "tooth", "#EEF0E2"],
  ["blood-sugar-balanced-plate", "plate", "#F0E3E0", "#D9773F", "#C98A5B"],
  ["blood-sugar-walk", "walk", "#E3EDE5", "#9CC4A6"],
  ["blood-sugar-fiber-foods", "bowl", "#F4EBDD", "#8DB598", "#E9B44C"],
  ["foot-hygiene-routine", "care", "#ECE8F1", "#9A8BB5"],
  ["nail-care-tools", "nail", "#EDE8F2", "#9A8BB5"],
  ["healthy-feet", "sock", "#F1ECF4", "#9A8BB5"],
];
list.forEach(([f, m, bg, a, b]) => {
  const dots = `<circle cx="120" cy="120" r="110" fill="#fff" opacity=".35"/><circle cx="1100" cy="650" r="170" fill="#fff" opacity=".3"/>`;
  fs.writeFileSync(
    `public/images/${f}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750"><rect width="1200" height="750" fill="${bg}"/>${dots}${M[m](a, b)}</svg>`,
  );
});
console.log(list.length + " images written");
