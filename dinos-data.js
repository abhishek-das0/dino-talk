const DINOSAURS = [
  {
    "id": "tyrannosaurus-rex",
    "name": "Tyrannosaurus Rex",
    "speak": "Tyranno-sore-us Rex!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/tyrannosaurus-rex.jpg"
  },
  {
    "id": "triceratops",
    "name": "Triceratops",
    "speak": "Tri-ser-ah-tops!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/triceratops.jpg"
  },
  {
    "id": "stegosaurus",
    "name": "Stegosaurus",
    "speak": "Stego-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/stegosaurus.jpg"
  },
  {
    "id": "brachiosaurus",
    "name": "Brachiosaurus",
    "speak": "Brachio-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/brachiosaurus.jpg"
  },
  {
    "id": "velociraptor",
    "name": "Velociraptor",
    "speak": "Velociraptor!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/velociraptor.jpg"
  },
  {
    "id": "ankylosaurus",
    "name": "Ankylosaurus",
    "speak": "Ankylo-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/ankylosaurus.jpg"
  },
  {
    "id": "pterodactyl",
    "name": "Pterodactyl",
    "speak": "Pterodactyl!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/pterodactyl.jpg"
  },
  {
    "id": "spinosaurus",
    "name": "Spinosaurus",
    "speak": "Spino-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/spinosaurus.jpg"
  },
  {
    "id": "diplodocus",
    "name": "Diplodocus",
    "speak": "Diplodocus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/diplodocus.jpg"
  },
  {
    "id": "parasaurolophus",
    "name": "Parasaurolophus",
    "speak": "Parasaurolophus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/parasaurolophus.jpg"
  },
  {
    "id": "allosaurus",
    "name": "Allosaurus",
    "speak": "Allo-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/allosaurus.jpg"
  },
  {
    "id": "pachycephalosaurus",
    "name": "Pachycephalosaurus",
    "speak": "Pachycephalo-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/pachycephalosaurus.jpg"
  },
  {
    "id": "apatosaurus",
    "name": "Apatosaurus",
    "speak": "Apato-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/apatosaurus.jpg"
  },
  {
    "id": "iguanodon",
    "name": "Iguanodon",
    "speak": "Iguanodon!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/iguanodon.jpg"
  },
  {
    "id": "carnotaurus",
    "name": "Carnotaurus",
    "speak": "Carnotaurus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/carnotaurus.jpg"
  },
  {
    "id": "baryonyx",
    "name": "Baryonyx",
    "speak": "Baryonyx!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/baryonyx.jpg"
  },
  {
    "id": "giganotosaurus",
    "name": "Giganotosaurus",
    "speak": "Giganoto-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/giganotosaurus.jpg"
  },
  {
    "id": "therizinosaurus",
    "name": "Therizinosaurus",
    "speak": "Therizino-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/therizinosaurus.jpg"
  },
  {
    "id": "mosasaurus",
    "name": "Mosasaurus",
    "speak": "Mosa-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/mosasaurus.jpg"
  },
  {
    "id": "plesiosaur",
    "name": "Plesiosaur",
    "speak": "Plesiosaur!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/plesiosaur.jpg"
  },
  {
    "id": "compsognathus",
    "name": "Compsognathus",
    "speak": "Compsognathus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/compsognathus.jpg"
  },
  {
    "id": "gallimimus",
    "name": "Gallimimus",
    "speak": "Gallimimus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/gallimimus.jpg"
  },
  {
    "id": "oviraptor",
    "name": "Oviraptor",
    "speak": "Oviraptor!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/oviraptor.jpg"
  },
  {
    "id": "troodon",
    "name": "Troodon",
    "speak": "Troodon!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/troodon.jpg"
  },
  {
    "id": "corythosaurus",
    "name": "Corythosaurus",
    "speak": "Corytho-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/corythosaurus.jpg"
  },
  {
    "id": "pteranodon",
    "name": "Pteranodon",
    "speak": "Pteranodon!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/pteranodon.jpg"
  },
  {
    "id": "dimetrodon",
    "name": "Dimetrodon",
    "speak": "Dimetrodon!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/dimetrodon.jpg"
  },
  {
    "id": "kentrosaurus",
    "name": "Kentrosaurus",
    "speak": "Kentro-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/kentrosaurus.jpg"
  },
  {
    "id": "amargasaurus",
    "name": "Amargasaurus",
    "speak": "Amarga-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/amargasaurus.jpg"
  },
  {
    "id": "argentinosaurus",
    "name": "Argentinosaurus",
    "speak": "Argentino-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/argentinosaurus.jpg"
  },
  {
    "id": "deinonychus",
    "name": "Deinonychus",
    "speak": "Deinonychus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/deinonychus.jpg"
  },
  {
    "id": "utahraptor",
    "name": "Utahraptor",
    "speak": "Utahraptor!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/utahraptor.jpg"
  },
  {
    "id": "microraptor",
    "name": "Microraptor",
    "speak": "Microraptor!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/microraptor.jpg"
  },
  {
    "id": "dilophosaurus",
    "name": "Dilophosaurus",
    "speak": "Dilopho-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/dilophosaurus.jpg"
  },
  {
    "id": "ceratosaurus",
    "name": "Ceratosaurus",
    "speak": "Cerato-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/ceratosaurus.jpg"
  },
  {
    "id": "suchomimus",
    "name": "Suchomimus",
    "speak": "Suchomimus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/suchomimus.jpg"
  },
  {
    "id": "majungasaurus",
    "name": "Majungasaurus",
    "speak": "Majunga-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/majungasaurus.jpg"
  },
  {
    "id": "torosaurus",
    "name": "Torosaurus",
    "speak": "Toro-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/torosaurus.jpg"
  },
  {
    "id": "styracosaurus",
    "name": "Styracosaurus",
    "speak": "Styraco-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/styracosaurus.jpg"
  },
  {
    "id": "chasmosaurus",
    "name": "Chasmosaurus",
    "speak": "Chasmo-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/chasmosaurus.jpg"
  },
  {
    "id": "protoceratops",
    "name": "Protoceratops",
    "speak": "Proto-ser-ah-tops!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/protoceratops.jpg"
  },
  {
    "id": "psittacosaurus",
    "name": "Psittacosaurus",
    "speak": "Psittaco-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/psittacosaurus.jpg"
  },
  {
    "id": "euoplocephalus",
    "name": "Euoplocephalus",
    "speak": "Euoplocephalus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/euoplocephalus.jpg"
  },
  {
    "id": "maiasaura",
    "name": "Maiasaura",
    "speak": "Maiasaura!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/maiasaura.jpg"
  },
  {
    "id": "edmontosaurus",
    "name": "Edmontosaurus",
    "speak": "Edmonto-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/edmontosaurus.jpg"
  },
  {
    "id": "carcharodontosaurus",
    "name": "Carcharodontosaurus",
    "speak": "Carcharodonto-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/carcharodontosaurus.jpg"
  },
  {
    "id": "spinosaurus-aegyptiacus",
    "name": "Spinosaurus aegyptiacus",
    "speak": "Spino-sore-us aegyptiacus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/spinosaurus-aegyptiacus.jpg"
  },
  {
    "id": "quetzalcoatlus",
    "name": "Quetzalcoatlus",
    "speak": "Quetzalcoatlus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/quetzalcoatlus.jpg"
  },
  {
    "id": "ichthyosaurus",
    "name": "Ichthyosaurus",
    "speak": "Ichthyo-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/ichthyosaurus.jpg"
  },
  {
    "id": "dreadnoughtus",
    "name": "Dreadnoughtus",
    "speak": "Dreadnoughtus!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/dreadnoughtus.jpg"
  },
  {
    "id": "plateosaurus",
    "name": "Plateosaurus",
    "speak": "Plateo-sore-us!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/plateosaurus.jpg"
  },
  {
    "id": "coelophysis",
    "name": "Coelophysis",
    "speak": "Coelophysis!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/coelophysis.jpg"
  },
  {
    "id": "stegoceras",
    "name": "Stegoceras",
    "speak": "Stegoceras!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/stegoceras.jpg"
  },
  {
    "id": "prenocephale",
    "name": "Prenocephale",
    "speak": "Prenocephale!",
    "emoji": "\ud83e\udd96",
    "img": "dinos/prenocephale.jpg"
  }
];
