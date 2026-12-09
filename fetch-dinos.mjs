import fs from "fs";
import path from "path";

const DINOS = [
  "Tyrannosaurus Rex", "Triceratops", "Stegosaurus", "Brachiosaurus", "Velociraptor",
  "Ankylosaurus", "Pterodactyl", "Spinosaurus", "Diplodocus", "Parasaurolophus",
  "Allosaurus", "Pachycephalosaurus", "Apatosaurus", "Iguanodon", "Carnotaurus",
  "Baryonyx", "Giganotosaurus", "Therizinosaurus", "Mosasaurus", "Plesiosaur",
  "Compsognathus", "Gallimimus", "Oviraptor", "Troodon", "Corythosaurus",
  "Pteranodon", "Dimetrodon", "Kentrosaurus", "Amargasaurus", "Argentinosaurus",
  "Deinonychus", "Utahraptor", "Microraptor", "Dilophosaurus", "Ceratosaurus",
  "Suchomimus", "Majungasaurus", "Torosaurus", "Styracosaurus", "Chasmosaurus",
  "Protoceratops", "Psittacosaurus", "Euoplocephalus", "Maiasaura", "Edmontosaurus",
  "Carcharodontosaurus", "Spinosaurus aegyptiacus", "Quetzalcoatlus", "Ichthyosaurus",
  "Dreadnoughtus", "Plateosaurus", "Coelophysis", "Stegoceras", "Prenocephale"
];

const OUT_DIR = path.join(process.cwd(), "dinos");
fs.mkdirSync(OUT_DIR, { recursive: true });

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function makePhonetic(name) {
  return name.replace(/saurus/gi, "-sore-us").replace(/ceratops/gi, "-ser-ah-tops") + "!";
}

async function findImageUrl(dinoName) {
  const query = encodeURIComponent(`${dinoName} dinosaur`);
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${query}&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=600&format=json&origin=*`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];

  for (const page of pages) {
    const info = page?.imageinfo?.[0];
    const thumbUrl = info?.thumburl || info?.url;
    if (thumbUrl && /\.(jpe?g|png|webp)(\?|$)/i.test(thumbUrl)) {
      return thumbUrl;
    }
  }
  return null;
}

const results = [];

for (const name of DINOS) {
  const slug = slugify(name);
  const filePath = path.join(OUT_DIR, `${slug}.jpg`);
  const relPath = `dinos/${slug}.jpg`;

  try {
    const imgUrl = await findImageUrl(name);
    if (!imgUrl) {
      console.log(`No image found for: ${name}`);
      results.push({ id: slug, name, speak: makePhonetic(name), emoji: "🦖", img: null });
      continue;
    }

    const imgRes = await fetch(imgUrl);
    if (!imgRes.ok) throw new Error(`HTTP ${imgRes.status}`);
    const buffer = Buffer.from(await imgRes.arrayBuffer());
    fs.writeFileSync(filePath, buffer);
    console.log(`Downloaded: ${relPath}`);
    results.push({ id: slug, name, speak: makePhonetic(name), emoji: "🦖", img: relPath });
  } catch (err) {
    console.log(`Failed ${name}: ${err.message}`);
    results.push({ id: slug, name, speak: makePhonetic(name), emoji: "🦖", img: null });
  }
}

const jsOutput = `const DINOSAURS = ${JSON.stringify(results, null, 2)};\n`;
fs.writeFileSync(path.join(process.cwd(), "dinos-data.js"), jsOutput);
console.log(`Done! Saved ${results.length} entries to dinos-data.js`);
