import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "csv-parse/sync";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const backendDirectory = path.resolve(scriptDirectory, "..");
const csvPath = path.join(backendDirectory, "prisma/csv/posters.csv");
const imageDirectory = path.join(backendDirectory, "public/images");

const palettes = {
  1: ["#281b36", "#e85d45", "#ffd27e"],
  2: ["#113044", "#328f9c", "#f3d99b"],
  3: ["#143b3b", "#72a989", "#e8dfc3"],
  4: ["#382536", "#bd6b5a", "#f1d39a"],
  5: ["#18244a", "#7460a9", "#f2d789"],
  6: ["#170f27", "#762d47", "#d8bdd1"],
  7: ["#352448", "#df8b70", "#ffe29b"],
  8: ["#12232f", "#a64e47", "#d7c79c"],
  9: ["#24334b", "#ca7080", "#ffe7c3"],
  10: ["#09152f", "#4659ad", "#b4a5e9"],
};

const scenes = {
  4: `<path d="M0 550 65 490v-95h68v45l75-105 95 102 96-176 97 142 104-90v237Z" fill="#251c35"/><circle cx="420" cy="360" r="86" fill="var(--light)"/><path d="M150 590h300l-70 150H220Z" fill="#171a30"/><path d="m288 740 12-145h12l10 145" fill="var(--light)"/><path d="M70 480q30-70 62 0m295-53q33-76 66 0" fill="none" stroke="var(--accent)" stroke-width="18"/>`,
  5: `<rect x="40" y="360" width="520" height="190" rx="8" fill="#172b40"/><rect x="90" y="395" width="105" height="65" fill="var(--light)"/><rect x="215" y="395" width="105" height="65" fill="var(--light)"/><rect x="340" y="395" width="105" height="65" fill="var(--light)"/><path d="M60 590 245 540m295 50L355 540" stroke="var(--accent)" stroke-width="10"/><path d="M210 620h180M240 650h120" stroke="#e9d3a0" stroke-width="6"/>`,
  6: `<path d="M0 560h600V260H0Z" fill="#171b31"/><path d="M70 260v300m130-300v300m130-300v300m130-300v300m130-300v300" stroke="#49324d" stroke-width="12"/><circle cx="445" cy="260" r="58" fill="var(--light)"/><path d="M236 550q8-115 65-115t65 115m-75-115v-64h35v64" fill="#0d1427"/><path d="M190 570h220" stroke="var(--accent)" stroke-width="8"/>`,
  7: `<path d="M0 390h600" stroke="#ead6a3" stroke-width="12"/><path d="M35 280v340m90-340v340m90-340v340m90-340v340m90-340v340m90-340v340m90-340v340" stroke="#263348" stroke-width="8"/><path d="M250 590q5-90 42-90t42 90m-45-90v-62h24v62" fill="#172033"/><path d="M0 650h600" stroke="var(--accent)" stroke-width="30"/>`,
  8: `<path d="M0 540 90 350l92 135 96-250 120 272 75-168 127 201v140H0Z" fill="#153d4b"/><path d="M0 610q130-50 260 0t340 0v120H0Z" fill="#24788a"/><path d="M280 385 470 515 330 540Z" fill="#f2dfb0" opacity=".9"/><circle cx="460" cy="235" r="48" fill="var(--light)"/>`,
  9: `<path d="M0 510 160 250l120 260 112-170 208 250v140H0Z" fill="#253c54"/><path d="m100 350 60-100 48 102-48-25Zm210 10 82-110 58 126-70-31Z" fill="#e5eadb"/><path d="M0 650q110-50 220 0t380 0v100H0Z" fill="#336779"/><path d="M90 675h130m-105-18 20 18-20 18" stroke="var(--light)" stroke-width="8"/>`,
  10: `<path d="M70 570 160 430l90 140 95-215 110 215 85-120 60 120v100H70Z" fill="#ba8251"/><path d="M205 420V300h190v120m-220 0h250" fill="none" stroke="#ecd49b" stroke-width="18"/><circle cx="300" cy="360" r="49" fill="var(--light)" opacity=".8"/><path d="M0 630q150-55 300 0t300 0v100H0Z" fill="#293746"/>`,
  11: `<path d="M0 450q150-68 300 0t300 0v270H0Z" fill="#7ab5b0"/><path d="M0 510q140-50 300 0t300 0M0 590q140-50 300 0t300 0" fill="none" stroke="#d1e6d9" stroke-width="10" opacity=".7"/><path d="M145 420q42-74 110-16 25 22 52 0 68-58 110 16-46-22-83 20-58 55-116 0-37-42-73-20Z" fill="#152e3b"/><path d="M280 409h18l-12 20Z" fill="var(--light)"/>`,
  12: `<path d="M40 520V320h95v200m35 0V240h120v280m34 0V350h93v170m36 0V285h105v235m34 0V390h70v130" fill="#233c4b"/><path d="M0 565q150-55 300 0t300 0v170H0Z" fill="#466e73"/><g fill="#f0cf91"><circle cx="105" cy="370" r="9"/><circle cx="225" cy="300" r="9"/><circle cx="380" cy="400" r="9"/><circle cx="500" cy="340" r="9"/></g><path d="M70 610q90 55 180 0m90 30q90 55 180 0" fill="none" stroke="#d5b77e" stroke-width="6"/>`,
  13: `<rect x="85" y="300" width="430" height="315" fill="#58413b"/><path d="M60 320 300 170l240 150Z" fill="#302f3a"/><g fill="var(--light)"><rect x="125" y="365" width="76" height="95"/><rect x="260" y="365" width="76" height="95"/><rect x="395" y="365" width="76" height="95"/></g><path d="M300 610V495h70v120" fill="#2a2835"/><path d="M0 670q100-62 200 0t200 0 200 0" fill="none" stroke="var(--accent)" stroke-width="18"/>`,
  14: `<path d="M75 210h450v440H75Z" fill="#453445"/><path d="M115 250h155v340H115Zm215 0h155v340H330Z" fill="#1d2532"/><path d="M115 390h155m60 0h155" stroke="var(--light)" stroke-width="8" opacity=".65"/><path d="M0 690q140-80 300 0t300 0" fill="none" stroke="#c0a9a0" stroke-width="24"/>`,
  15: `<path d="M0 520 300 390l300 130v210H0Z" fill="#433443"/><path d="M0 550h600M0 600h600" stroke="var(--light)" stroke-width="12"/><path d="M90 450v280m420-280v280" stroke="#362a3a" stroke-width="24"/><circle cx="145" cy="325" r="72" fill="var(--accent)"/><circle cx="465" cy="300" r="95" fill="var(--light)" opacity=".7"/><path d="M270 700q5-95 30-95t30 95m-37-92v-42h14v42" fill="#1c2636"/>`,
  16: `<path d="M0 620 125 490l110 72 110-185 105 170 115-100 35 73v180H0Z" fill="#33444c"/><path d="M0 690q120-66 240 0t360 0" fill="none" stroke="#c8a18b" stroke-width="22"/><path d="M120 425q70-100 140 0m80 0q70-100 140 0" fill="none" stroke="var(--light)" stroke-width="8"/><circle cx="300" cy="285" r="56" fill="var(--accent)" opacity=".75"/>`,
  17: `<path d="M0 600 95 420l90 82 114-235 103 232 100-120 98 170v140H0Z" fill="#283450"/><path d="M205 455q30-120 125-115 80 4 92 76-45-24-72 25-38 68-91 49-45-17-54-35Z" fill="#151d35"/><path d="M395 402q60-50 80 20l-44 18" fill="none" stroke="var(--light)" stroke-width="14"/><circle cx="110" cy="250" r="48" fill="var(--light)"/>`,
  18: `<circle cx="300" cy="350" r="132" fill="#e9e6d4"/><circle cx="300" cy="350" r="90" fill="var(--accent)"/><path d="M235 470q8-105 65-105t65 105m-70-105v-48h20v48" fill="#17213e"/><path d="M0 600 90 450l90 150 95-160 98 160 110-190 117 190v120H0Z" fill="#18213c"/><g fill="var(--light)"><circle cx="105" cy="160" r="5"/><circle cx="470" cy="190" r="6"/><circle cx="390" cy="100" r="4"/></g>`,
  19: `<path d="M300 205c-145 0-205 128-205 255 0 120 94 184 205 184s205-64 205-184c0-127-60-255-205-255Z" fill="#263d42"/><path d="M300 325c-28-55-105-28-83 28 16 42 83 86 83 86s67-44 83-86c22-56-55-83-83-28Z" fill="var(--light)"/><path d="M65 670 150 465m385 205-85-205M180 700l56-225m184 225-56-225" stroke="#101f2d" stroke-width="24"/>`,
  20: `<path d="M70 650V270h460v380M130 650V330h340v320" fill="none" stroke="#27233f" stroke-width="28"/><path d="M220 650V420h160v230" fill="var(--accent)" opacity=".8"/><path d="M260 650V470h80v180" fill="#f5d899"/><g fill="var(--light)"><circle cx="110" cy="200" r="8"/><circle cx="500" cy="180" r="7"/><circle cx="180" cy="130" r="5"/><circle cx="420" cy="115" r="5"/></g>`,
  21: `<path d="M90 620V360l210-160 210 160v260Z" fill="#201a2e"/><path d="M70 360 300 175l230 185" fill="none" stroke="#100f20" stroke-width="30"/><rect x="355" y="405" width="85" height="130" fill="var(--light)"/><path d="M0 655q110-60 220 0t380 0v100H0Z" fill="#54404e"/><circle cx="450" cy="170" r="58" fill="#d8cadb" opacity=".8"/>`,
  22: `<path d="M110 280 490 650M490 280 110 650M95 465h410M300 230v470" stroke="#3b3147" stroke-width="18"/><path d="M140 640 300 480l160 160v80H140Z" fill="#100f1d"/><circle cx="300" cy="235" r="42" fill="var(--light)"/><path d="M260 640q0-120 40-120t40 120" fill="#090d19"/><path d="M0 705h600" stroke="var(--accent)" stroke-width="18"/>`,
  23: `<rect x="130" y="180" width="340" height="470" rx="8" fill="#332b42" stroke="var(--light)" stroke-width="10"/><rect x="160" y="210" width="280" height="410" fill="#101628"/><path d="M210 590q8-180 90-180t90 180m-100-180v-55h20v55" fill="#d9c7cf"/><path d="M300 410q-60 20-70 95m70-95q60 20 70 95" fill="none" stroke="var(--accent)" stroke-width="8"/>`,
  24: `<path d="M90 260h420v390H90Zm70 70h280v250H160Zm65 65h150v120H225Z" fill="none" stroke="#4b344c" stroke-width="18"/><path d="M0 700h190m30-50h160m30 50h190" stroke="var(--accent)" stroke-width="16"/><rect x="260" y="420" width="80" height="110" fill="#d2bdcf"/><path d="M280 420v-45h40v45" stroke="#d2bdcf" stroke-width="12"/>`,
  25: `<rect x="80" y="220" width="440" height="440" fill="#28213d"/><path d="M145 650V350h310v300" fill="#17192d"/><path d="M145 350 300 230l155 120" fill="none" stroke="#100f20" stroke-width="28"/><circle cx="370" cy="445" r="70" fill="var(--accent)" opacity=".65"/><path d="M0 700q150-90 300 0t300 0" fill="none" stroke="var(--light)" stroke-width="12"/>`,
  26: `<path d="M130 540h340l-24 120H154Z" fill="#684338"/><path d="M175 540V420h240v120" fill="#d89a69"/><path d="M210 420q0-90 85-90t85 90" fill="#f6e3c1"/><path d="M260 330q20-65 70 0" fill="none" stroke="#6d463a" stroke-width="12"/><path d="M300 270q-55-70 0-100 55 30 0 100" fill="var(--light)"/><circle cx="245" cy="460" r="10" fill="#352448"/><circle cx="355" cy="460" r="10" fill="#352448"/>`,
  27: `<path d="M75 490 300 300l225 190v190H75Z" fill="#51384c"/><path d="M250 690q8-145 50-145t50 145" fill="#65b9a0"/><circle cx="300" cy="470" r="55" fill="#75c9a9"/><circle cx="282" cy="458" r="7" fill="#122b39"/><circle cx="318" cy="458" r="7" fill="#122b39"/><path d="M282 488q18 17 36 0" fill="none" stroke="#122b39" stroke-width="6"/><path d="M420 620h80" stroke="var(--light)" stroke-width="14"/>`,
  28: `<path d="M0 550q150-80 300 0t300 0v180H0Z" fill="#d59c54"/><path d="M80 470h440l-35 135H115Z" fill="#4d5261"/><rect x="140" y="405" width="110" height="70" fill="var(--light)"/><rect x="280" y="405" width="110" height="70" fill="var(--light)"/><path d="M340 400q45-90 90 0m-220 0q45-90 90 0" fill="none" stroke="var(--accent)" stroke-width="12"/><g fill="#fff1c6"><circle cx="135" cy="340" r="14"/><circle cx="450" cy="330" r="12"/><circle cx="285" cy="290" r="15"/></g>`,
  29: `<path d="M145 550h310V370H145Z" fill="#f0d8b0"/><path d="M115 370 300 230l185 140Z" fill="#563b4c"/><path d="M185 545V420h85v125m60 0V420h85v125" fill="#3b3445"/><path d="M300 550v-60m-27 0h54" stroke="var(--accent)" stroke-width="12"/><g fill="#fff0c6"><circle cx="120" cy="620" r="9"/><circle cx="480" cy="620" r="9"/><circle cx="300" cy="680" r="9"/></g>`,
  30: `<rect x="90" y="210" width="420" height="430" fill="#28313d"/><path d="M130 250h150v155H130Zm190 0h150v155H320ZM130 445h150v155H130Zm190 0h150v155H320Z" fill="#c7a77f" stroke="#17212e" stroke-width="10"/><path d="m280 330 40 0m-40 190h40M205 405v40m190-40v40" stroke="var(--accent)" stroke-width="8"/><path d="M190 680h220" stroke="#d8c59c" stroke-width="10"/>`,
  31: `<path d="M0 230h600v390H0Z" fill="#17212f"/><path d="M80 245v280m140-280v280m140-280v280m140-280v280" stroke="#334451" stroke-width="12"/><rect x="385" y="340" width="112" height="155" fill="var(--light)" opacity=".8"/><path d="M405 490q8-135 36-135t38 135" fill="#18212b"/><path d="M70 650h460" stroke="var(--accent)" stroke-width="12"/>`,
  32: `<path d="M100 250h400v360H100Z" fill="#252c36"/><g fill="#d8c7a9"><path d="M150 520h65l-12 65h-42Zm110 0h65l-12 65h-42Zm110 0h65l-12 65h-42Zm-55-210h65l-12 65h-42Z"/></g><path d="M250 650h100" stroke="var(--accent)" stroke-width="10"/><circle cx="300" cy="190" r="52" fill="var(--light)"/>`,
  33: `<path d="M0 560 75 430l90 80 96-190 95 190 100-135 144 185v160H0Z" fill="#1b2b37"/><path d="M0 620h600" stroke="#d5b987" stroke-width="10"/><path d="M290 560q10-85 45-85t45 85m-52-85v-52h16v52" fill="#111922"/><path d="M160 675h280" stroke="var(--accent)" stroke-width="8"/><circle cx="465" cy="280" r="55" fill="var(--light)"/>`,
  34: `<path d="M0 470 300 245l300 225v265H0Z" fill="#345b70"/><path d="M0 510q150-65 300 0t300 0v225H0Z" fill="#327b87"/><path d="M80 520h440" stroke="#ead3a6" stroke-width="8"/><path d="M145 510v120m310-120v120" stroke="#f2dfb9" stroke-width="10"/><path d="M240 630q0-95 27-95t27 95m-32-95v-42h10v42m50 95q0-95 27-95t27 95m-32-95v-42h10v42" fill="#24334b"/>`,
  35: `<path d="M70 220h460v420H70Z" fill="#1d3045"/><path d="M115 260h360v340H115Z" fill="#dc9f72"/><path d="M115 420q140-90 360 0v180H115Z" fill="#617f8c"/><path d="M215 480q5-82 30-82t30 82m-34-82v-38h8v38m80 82q5-82 30-82t30 82m-34-82v-38h8v38" fill="#293647"/><path d="M180 600h240" stroke="var(--light)" stroke-width="6"/>`,
  36: `<rect x="145" y="220" width="310" height="420" rx="10" fill="#e7d3b6"/><path d="M180 285h235m-235 55h200m-200 55h220m-220 55h180" stroke="#8a6d68" stroke-width="8"/><path d="M340 510c-35-65-110-25-70 35 25 37 70 70 70 70s45-33 70-70c40-60-35-100-70-35Z" fill="var(--accent)"/><path d="M0 690q110-50 220 0t380 0" fill="none" stroke="var(--light)" stroke-width="14"/>`,
  37: `<circle cx="150" cy="150" r="5" fill="var(--light)"/><circle cx="470" cy="210" r="7" fill="var(--light)"/><circle cx="420" cy="120" r="4" fill="var(--light)"/><path d="M0 570q150-70 300 0t300 0v160H0Z" fill="#131c3e"/><path d="M180 525q120-135 240 0l-60 40H240Z" fill="#c3a3a8"/><path d="M295 525v-115m-25 115h50" stroke="#f5dfae" stroke-width="8"/><circle cx="300" cy="340" r="100" fill="none" stroke="var(--light)" stroke-width="3"/>`,
  38: `<circle cx="300" cy="430" r="155" fill="#b5a3dd" opacity=".65"/><circle cx="300" cy="430" r="120" fill="#19244a"/><path d="M190 450q110-85 220 0m-205 35q95-54 190 0" fill="none" stroke="var(--accent)" stroke-width="12"/><path d="M80 665h440M120 665V560h360v105" fill="none" stroke="#d7dfd5" stroke-width="12"/><g fill="var(--light)"><circle cx="90" cy="180" r="5"/><circle cx="510" cy="220" r="5"/><circle cx="210" cy="120" r="4"/></g>`,
  39: `<circle cx="300" cy="430" r="165" fill="#18213b" stroke="var(--light)" stroke-width="6"/><path d="M300 270v160l95 75" fill="none" stroke="var(--accent)" stroke-width="18"/><path d="M300 310 355 430l-55 120-55-120Z" fill="#7d6da9"/><circle cx="300" cy="430" r="18" fill="var(--light)"/><path d="M0 665h600" stroke="#26345a" stroke-width="22"/><g fill="var(--light)"><circle cx="110" cy="220" r="5"/><circle cx="500" cy="190" r="6"/></g>`,
  40: `<path d="M300 640V390" stroke="#b4bddb" stroke-width="14"/><path d="M115 405h370l-36 160H151Z" fill="#283966"/><path d="M160 460h280M185 505h230" stroke="var(--light)" stroke-width="8"/><path d="M80 650q220-165 440 0v80H80Z" fill="#111c3d"/><path d="M170 650 300 450l130 200" fill="none" stroke="var(--accent)" stroke-width="12"/><circle cx="300" cy="290" r="66" fill="var(--light)"/>`,
};

function escapeXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function titleLines(title) {
  const words = title.toUpperCase().split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > 17 && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

function renderPoster(poster, genreId) {
  const palette = palettes[genreId];
  const lines = titleLines(poster.name);
  const titleMarkup = lines
    .map((line, index) => `<text x="300" y="${760 + index * 47}" text-anchor="middle" class="title">${escapeXml(line)}</text>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 900" role="img" aria-labelledby="title">
  <title>${escapeXml(poster.name)}</title>
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${palette[0]}"/><stop offset=".63" stop-color="${palette[1]}"/><stop offset="1" stop-color="${palette[2]}"/></linearGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset=".58" stop-color="#101524" stop-opacity="0"/><stop offset="1" stop-color="#101524" stop-opacity=".88"/></linearGradient>
    <style>.title{font:800 38px 'Arial',sans-serif;letter-spacing:2px;fill:#fff4d8;paint-order:stroke;stroke:#17202c;stroke-width:3px;stroke-linejoin:round}.caption{font:14px 'Arial',sans-serif;letter-spacing:4px;fill:#f3dfb7}</style>
  </defs>
  <rect width="600" height="900" fill="url(#background)"/>
  <circle cx="300" cy="300" r="205" fill="${palette[2]}" opacity=".12"/>
  <path d="M0 120h600M0 690h600" stroke="#fff3db" stroke-opacity=".14" stroke-width="2"/>
  <g style="--light:${palette[2]};--accent:${palette[1]}">${scenes[poster.id]}</g>
  <rect y="650" width="600" height="250" fill="url(#shade)"/>
  <path d="M32 32h536v836H32Z" fill="none" stroke="#fff2d5" stroke-opacity=".62" stroke-width="3"/>
  ${titleMarkup}
  <text x="300" y="850" text-anchor="middle" class="caption">WALLYWOOD • ORIGINAL STORY</text>
</svg>`;
}

function genreIdForPoster(posterId) {
  if (posterId <= 7) return 1;
  if (posterId <= 11) return 2;
  if (posterId <= 14) return 3;
  if (posterId <= 17) return 4;
  if (posterId <= 21) return 5;
  if (posterId <= 25) return 6;
  if (posterId <= 29) return 7;
  if (posterId <= 33) return 8;
  if (posterId <= 37) return 9;
  return 10;
}

fs.mkdirSync(imageDirectory, { recursive: true });
const posters = parse(fs.readFileSync(csvPath, "utf8"), { columns: true, skip_empty_lines: true });

for (const poster of posters.filter(({ id }) => Number(id) >= 4)) {
  const imageName = path.basename(poster.image);
  if (!imageName.endsWith(".svg") || !/^[a-z0-9-]+\.svg$/.test(imageName)) {
    throw new Error(`Unexpected artwork filename: ${poster.image}`);
  }
  const outputPath = path.join(imageDirectory, imageName);
  fs.writeFileSync(outputPath, renderPoster(poster, genreIdForPoster(Number(poster.id))), "utf8");
}

console.log(`Generated ${posters.filter(({ id }) => Number(id) >= 4).length} original SVG poster illustrations.`);
