/*
  OptimaEd VR Experience Catalog — LOCATIONS DATA FILE
  ------------------------------------------------------------------
  One { ... } block per VR location (room). Copy a block to add a new one.

  FIELDS
    name      Location name as it appears in the VR menu
    image     Screenshot path, e.g. "images/locations/roman-villa.jpg"  ("" if none yet)
    settings  Any of: "Ancient World", "Medieval", "American History & Government",
              "Historic Cities & Towns", "Literature Settings", "Nature & Environments",
              "Space", "Science & Labs", "Arts & Culture", "Everyday & Community",
              "Meeting & Work Spaces", "Fantasy & Seasonal"
    subjects  Same subject list as experiences
    tags      Extra search words (comma separated)
    usedIn    Names of experiences built in this location (must match experiences.js exactly)
    isNew     true = shows a "New" badge
*/
window.LOCATIONS = [
 {
  "name": "A City of Rome",
  "image": "images/locations/a-city-of-rome.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History",
   "Foreign Languages"
  ],
  "tags": "Rome, Roman Empire, Latin, ancient",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Roman Road",
  "image": "images/locations/roman-road.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Rome, Roman Empire, ancient",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Roman Road (Night)",
  "image": "images/locations/roman-road-night.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Rome, Roman Empire, ancient, night",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Roman Village",
  "image": "images/locations/roman-village.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Rome, Roman Empire, ancient",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Roman Villa",
  "image": "images/locations/roman-villa.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Rome, daily life, ancient, house",
  "usedIn": [
   "Roman Villa"
  ],
  "isNew": false
 },
 {
  "name": "Ancient Egypt",
  "image": "images/locations/ancient-egypt.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Egypt, pharaoh, Nile, ancient",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Pyramids of Giza",
  "image": "images/locations/pyramids-of-giza.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Egypt, pyramids, Sphinx, ancient",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Ziggurat in Mesopotamia",
  "image": "images/locations/ziggurat-in-mesopotamia.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Mesopotamia, Sumer, ancient, Iraq",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Maya Pyramid",
  "image": "images/locations/maya-pyramid.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History",
   "Foreign Languages"
  ],
  "tags": "Maya, Mesoamerica, Mexico, ancient",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Mount Olympus",
  "image": "images/locations/mount-olympus.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History",
   "English Language Arts",
   "Math"
  ],
  "tags": "Greece, Greek mythology, gods, ancient",
  "usedIn": [
   "Greek Mythology Journey",
   "Geometric Shapes"
  ],
  "isNew": false
 },
 {
  "name": "Great Wall of China",
  "image": "images/locations/great-wall-of-china.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History",
   "Foreign Languages"
  ],
  "tags": "China, Great Wall, Mongols, ancient",
  "usedIn": [
   "Mongol Invasion",
   "Ancient China: Great Wall Trivia Walk"
  ],
  "isNew": false
 },
 {
  "name": "Arabia (Day)",
  "image": "images/locations/arabia-day.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Middle East, desert, market, Silk Road",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Arabia (Night)",
  "image": "images/locations/arabia-night.jpg",
  "settings": [
   "Ancient World"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Middle East, desert, market, Silk Road, night",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Medieval Castle (Day)",
  "image": "images/locations/medieval-castle-day.jpg",
  "settings": [
   "Medieval"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "castle, knights, Middle Ages",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Medieval Castle (Night)",
  "image": "images/locations/medieval-castle-night.jpg",
  "settings": [
   "Medieval"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "castle, knights, Middle Ages, night",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Medieval Castle MEGA",
  "image": "images/locations/medieval-castle-mega.jpg",
  "settings": [
   "Medieval"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "castle, knights, Middle Ages, large",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Medieval Town (Sunny)",
  "image": "images/locations/medieval-town-sunny.jpg",
  "settings": [
   "Medieval"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "village, Middle Ages, Tudor",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Medieval Town (Rainy)",
  "image": "images/locations/medieval-town-rainy.jpg",
  "settings": [
   "Medieval"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "village, Middle Ages, Tudor, rain",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Medieval Forest",
  "image": "images/locations/medieval-forest.jpg",
  "settings": [
   "Medieval",
   "Nature & Environments"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "forest, Robin Hood, Middle Ages",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "The Great Hall",
  "image": "images/locations/the-great-hall.jpg",
  "settings": [
   "Medieval"
  ],
  "subjects": [
   "English Language Arts",
   "Holiday/Theme"
  ],
  "tags": "banquet hall, wizard school, Middle Ages",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Philadelphia Independence Hall",
  "image": "images/locations/philadelphia-independence-hall.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History"
  ],
  "tags": "American Revolution, Declaration of Independence, Constitution",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Colonial Williamsburg",
  "image": "images/locations/colonial-williamsburg.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History"
  ],
  "tags": "colonial America, Virginia, Revolution",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "United States Capitol",
  "image": "images/locations/united-states-capitol.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History"
  ],
  "tags": "government, Congress, Washington DC, civics",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Supreme Court",
  "image": "images/locations/supreme-court.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History"
  ],
  "tags": "government, courts, civics, law",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Iroquois Longhouse",
  "image": "images/locations/iroquois-longhouse.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Native American, Haudenosaunee, Iroquois",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Western Town",
  "image": "images/locations/western-town.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "Old West, frontier, cowboys",
  "usedIn": [
   "Oregon Trail: The Journey Begins"
  ],
  "isNew": false
 },
 {
  "name": "The Alamo Fortress",
  "image": "images/locations/the-alamo-fortress.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Texas, Texas Revolution",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "The Alamo Fortress (Night)",
  "image": "images/locations/the-alamo-fortress-night.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History"
  ],
  "tags": "Texas, Texas Revolution, night",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Immigrant Steam Ship (Day)",
  "image": "images/locations/immigrant-steam-ship-day.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "immigration, Ellis Island, ship",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Immigrant Steam Ship (Dusk)",
  "image": "images/locations/immigrant-steam-ship-dusk.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "immigration, Ellis Island, ship",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "WWI Trench",
  "image": "images/locations/wwi-trench.jpg",
  "settings": [
   "American History & Government"
  ],
  "subjects": [
   "History"
  ],
  "tags": "World War I, trench warfare, soldiers",
  "usedIn": [
   "World War I: Trench Warfare"
  ],
  "isNew": false
 },
 {
  "name": "Aircraft Carrier",
  "image": "images/locations/aircraft-carrier.jpg",
  "settings": [
   "American History & Government",
   "Everyday & Community"
  ],
  "subjects": [
   "History",
   "Electives"
  ],
  "tags": "Navy, military, ship, jets",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Boston, Massachusetts Village (The Scarlet Letter)",
  "image": "images/locations/boston-massachusetts-village-the-scarlet-letter.jpg",
  "settings": [
   "American History & Government",
   "Literature Settings"
  ],
  "subjects": [
   "English Language Arts",
   "History"
  ],
  "tags": "Puritans, colonial, Scarlet Letter, Hawthorne",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Historical City (Day)",
  "image": "images/locations/historical-city-day.jpg",
  "settings": [
   "Historic Cities & Towns"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "European city, 1800s, street",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Historical City (Night)",
  "image": "images/locations/historical-city-night.jpg",
  "settings": [
   "Historic Cities & Towns"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "European city, 1800s, street, night",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Snowy Historical City",
  "image": "images/locations/snowy-historical-city.jpg",
  "settings": [
   "Historic Cities & Towns",
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "History",
   "English Language Arts",
   "Holiday/Theme"
  ],
  "tags": "winter, snow, 1800s, Christmas",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "City of Paris",
  "image": "images/locations/city-of-paris.jpg",
  "settings": [
   "Historic Cities & Towns"
  ],
  "subjects": [
   "Foreign Languages",
   "Art"
  ],
  "tags": "France, French, Paris",
  "usedIn": [
   "A Day in Paris"
  ],
  "isNew": false
 },
 {
  "name": "La Perla, Puerto Rico (Day)",
  "image": "images/locations/la-perla-puerto-rico-day.jpg",
  "settings": [
   "Historic Cities & Towns"
  ],
  "subjects": [
   "Foreign Languages",
   "History"
  ],
  "tags": "Puerto Rico, San Juan, Spanish, Caribbean",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "La Perla, Puerto Rico (Night)",
  "image": "images/locations/la-perla-puerto-rico-night.jpg",
  "settings": [
   "Historic Cities & Towns"
  ],
  "subjects": [
   "Foreign Languages",
   "History"
  ],
  "tags": "Puerto Rico, San Juan, Spanish, Caribbean, night",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Old Town",
  "image": "images/locations/old-town.jpg",
  "settings": [
   "Historic Cities & Towns"
  ],
  "subjects": [
   "History",
   "English Language Arts"
  ],
  "tags": "small town, village, horses",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Farm Town (Micro)",
  "image": "images/locations/farm-town-micro.jpg",
  "settings": [
   "Historic Cities & Towns",
   "Everyday & Community"
  ],
  "subjects": [
   "Science",
   "History"
  ],
  "tags": "farm, agriculture, crops",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "The Countryside",
  "image": "images/locations/the-countryside.jpg",
  "settings": [
   "Nature & Environments"
  ],
  "subjects": [
   "Science",
   "English Language Arts"
  ],
  "tags": "farm, fields, rural",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "221B Baker Street",
  "image": "images/locations/221b-baker-street.jpg",
  "settings": [
   "Literature Settings"
  ],
  "subjects": [
   "English Language Arts"
  ],
  "tags": "Sherlock Holmes, London, mystery, Victorian",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Maycomb",
  "image": "images/locations/maycomb.jpg",
  "settings": [
   "Literature Settings"
  ],
  "subjects": [
   "English Language Arts",
   "History"
  ],
  "tags": "To Kill a Mockingbird, Alabama, 1930s",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Lord of the Flies Runway",
  "image": "images/locations/lord-of-the-flies-runway.jpg",
  "settings": [
   "Literature Settings"
  ],
  "subjects": [
   "English Language Arts"
  ],
  "tags": "Lord of the Flies, island, plane crash",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Deserted Isles",
  "image": "images/locations/deserted-isles.jpg",
  "settings": [
   "Literature Settings",
   "Nature & Environments"
  ],
  "subjects": [
   "English Language Arts",
   "Science"
  ],
  "tags": "island, beach, survival, Lord of the Flies",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Globe Theatre",
  "image": "images/locations/globe-theatre.jpg",
  "settings": [
   "Literature Settings",
   "Arts & Culture"
  ],
  "subjects": [
   "English Language Arts",
   "History",
   "Art"
  ],
  "tags": "Shakespeare, theater, London",
  "usedIn": [
   "Shakespeare's Globe Theatre"
  ],
  "isNew": false
 },
 {
  "name": "Tranquil Forest",
  "image": "images/locations/tranquil-forest.jpg",
  "settings": [
   "Nature & Environments"
  ],
  "subjects": [
   "Science",
   "English Language Arts"
  ],
  "tags": "forest, nature, calm",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Tranquil Forest MEGA",
  "image": "images/locations/tranquil-forest-mega.jpg",
  "settings": [
   "Nature & Environments"
  ],
  "subjects": [
   "Science",
   "English Language Arts"
  ],
  "tags": "forest, nature, calm, large",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Tropical Rainforest",
  "image": "images/locations/tropical-rainforest.jpg",
  "settings": [
   "Nature & Environments"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "rainforest, biome, jungle",
  "usedIn": [
   "Exploring Biomes"
  ],
  "isNew": false
 },
 {
  "name": "The Everglades",
  "image": "images/locations/the-everglades.jpg",
  "settings": [
   "Nature & Environments"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "Florida, wetlands, swamp, ecosystem",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Under the Ocean",
  "image": "images/locations/under-the-ocean.jpg",
  "settings": [
   "Nature & Environments"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "ocean, underwater, coral reef, marine life",
  "usedIn": [
   "Exploring Oceans"
  ],
  "isNew": false
 },
 {
  "name": "Ice Caverns",
  "image": "images/locations/ice-caverns.jpg",
  "settings": [
   "Nature & Environments",
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "Science",
   "Holiday/Theme"
  ],
  "tags": "ice, cave, winter, frozen",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Galaxy",
  "image": "images/locations/optima-galaxy.jpg",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "galaxy, stars, Milky Way",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Outer Space",
  "image": "images/locations/optima-outer-space.jpg",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "space, planets, solar system",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Moonscape",
  "image": "images/locations/optima-moonscape.jpg",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "Moon, lunar surface",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Moonscape (Moon Rocks Added)",
  "image": "",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "Moon, lunar surface, moon rocks",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Moonbase",
  "image": "images/locations/optima-moonbase.jpg",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "Moon, lunar base, astronauts",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Artemis Expedition Launchpad",
  "image": "images/locations/artemis-expedition-launchpad.jpg",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "NASA, Artemis, rocket, launch",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Artemis Training Facility",
  "image": "",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "NASA, Artemis, astronaut training",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Saturn V Launchpad",
  "image": "images/locations/saturn-v-launchpad.jpg",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science",
   "History",
   "Math"
  ],
  "tags": "NASA, Apollo, Saturn V, rocket",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Mars Crater",
  "image": "images/locations/mars-crater.jpg",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "Mars, red planet, crater",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Planetarium",
  "image": "images/locations/optima-planetarium.jpg",
  "settings": [
   "Space",
   "Science & Labs"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "planets, stars, solar system, astronomy",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "OptimaED Science Lab",
  "image": "images/locations/optimaed-science-lab.jpg",
  "settings": [
   "Science & Labs"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "lab, experiments, classroom",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Chemistry Lab",
  "image": "images/locations/optima-chemistry-lab.jpg",
  "settings": [
   "Science & Labs"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "chemistry, lab, experiments",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Animal Cell",
  "image": "images/locations/animal-cell.jpg",
  "settings": [
   "Science & Labs"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "cell, biology, organelles",
  "usedIn": [
   "Animal Cell"
  ],
  "isNew": false
 },
 {
  "name": "Explore the Brain",
  "image": "images/locations/explore-the-brain.jpg",
  "settings": [
   "Science & Labs"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "brain, neurons, anatomy, nervous system",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Dr. Victor's Laboratory",
  "image": "images/locations/dr-victor-s-laboratory.jpg",
  "settings": [
   "Science & Labs",
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "Science",
   "English Language Arts",
   "Holiday/Theme"
  ],
  "tags": "mad scientist, Frankenstein, mystery, Halloween",
  "usedIn": [
   "The Mystery of Dr. Victor's Laboratory"
  ],
  "isNew": false
 },
 {
  "name": "Optima Gallery",
  "image": "images/locations/optima-gallery.jpg",
  "settings": [
   "Arts & Culture"
  ],
  "subjects": [
   "Art",
   "History"
  ],
  "tags": "gallery, museum, exhibit",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Centum Gallery",
  "image": "images/locations/optima-centum-gallery.jpg",
  "settings": [
   "Arts & Culture"
  ],
  "subjects": [
   "Art",
   "History"
  ],
  "tags": "gallery, museum, exhibit",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Sistine Chapel",
  "image": "images/locations/sistine-chapel.jpg",
  "settings": [
   "Arts & Culture"
  ],
  "subjects": [
   "Art",
   "History"
  ],
  "tags": "Michelangelo, Renaissance, Vatican, Italy",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "National Library",
  "image": "images/locations/national-library.jpg",
  "settings": [
   "Arts & Culture",
   "Everyday & Community"
  ],
  "subjects": [
   "English Language Arts"
  ],
  "tags": "library, books, reading, research",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Sphere Oasis",
  "image": "images/locations/optima-sphere-oasis.jpg",
  "settings": [
   "Arts & Culture",
   "Nature & Environments"
  ],
  "subjects": [
   "History",
   "Foreign Languages",
   "Science"
  ],
  "tags": "360 spheres, gallery, virtual field trips",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Sydney Restaurant",
  "image": "images/locations/optima-sydney-restaurant.jpg",
  "settings": [
   "Everyday & Community"
  ],
  "subjects": [
   "Foreign Languages",
   "Electives"
  ],
  "tags": "restaurant, food, ordering, Australia",
  "usedIn": [
   "Restaurant Role-Play"
  ],
  "isNew": false
 },
 {
  "name": "National Bank",
  "image": "images/locations/national-bank.jpg",
  "settings": [
   "Everyday & Community"
  ],
  "subjects": [
   "Math",
   "Electives"
  ],
  "tags": "bank, money, financial literacy",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Central Bank",
  "image": "images/locations/central-bank.jpg",
  "settings": [
   "Everyday & Community"
  ],
  "subjects": [
   "Math",
   "Electives"
  ],
  "tags": "bank, money, vault, cybersecurity",
  "usedIn": [
   "Central Bank"
  ],
  "isNew": false
 },
 {
  "name": "Optima News",
  "image": "images/locations/optima-news.jpg",
  "settings": [
   "Everyday & Community"
  ],
  "subjects": [
   "English Language Arts",
   "Electives"
  ],
  "tags": "news studio, broadcasting, media, presenting",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Classical Outdoor Classroom",
  "image": "images/locations/classical-outdoor-classroom.jpg",
  "settings": [
   "Everyday & Community"
  ],
  "subjects": [
   "Math",
   "English Language Arts",
   "Science",
   "History"
  ],
  "tags": "classroom, amphitheater, outdoor",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Playground",
  "image": "images/locations/playground.jpg",
  "settings": [
   "Everyday & Community"
  ],
  "subjects": [
   "Math",
   "Electives"
  ],
  "tags": "playground, park, PE, community",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Tennis Court",
  "image": "images/locations/tennis-court.jpg",
  "settings": [
   "Everyday & Community"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "sports, PE, tennis",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Factory Interior",
  "image": "images/locations/factory-interior.jpg",
  "settings": [
   "Everyday & Community"
  ],
  "subjects": [
   "Science",
   "Electives",
   "History"
  ],
  "tags": "factory, Industrial Revolution, assembly line, careers",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Skull Cove",
  "image": "images/locations/skull-cove.jpg",
  "settings": [
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "English Language Arts",
   "Holiday/Theme"
  ],
  "tags": "pirates, island, treasure, adventure",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Island Town",
  "image": "images/locations/island-town.jpg",
  "settings": [
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "English Language Arts"
  ],
  "tags": "island, fantasy, village, flying ship",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "The Forgotten Village",
  "image": "images/locations/the-forgotten-village.jpg",
  "settings": [
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "English Language Arts",
   "Holiday/Theme"
  ],
  "tags": "spooky, Halloween, village, mystery",
  "usedIn": [
   "Story Detectives: The Missing Halloween Story"
  ],
  "isNew": false
 },
 {
  "name": "Lighthouse (Night)",
  "image": "images/locations/lighthouse-night.jpg",
  "settings": [
   "Fantasy & Seasonal",
   "Nature & Environments"
  ],
  "subjects": [
   "English Language Arts",
   "Holiday/Theme"
  ],
  "tags": "lighthouse, coast, night, spooky",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Winter Maze",
  "image": "images/locations/winter-maze.jpg",
  "settings": [
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "Holiday/Theme",
   "Math"
  ],
  "tags": "winter, snow, maze, holiday",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Beach Island",
  "image": "images/locations/beach-island.jpg",
  "settings": [
   "Nature & Environments"
  ],
  "subjects": [
   "Science",
   "English Language Arts"
  ],
  "tags": "beach, island, ocean, sunset",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Winter Island",
  "image": "images/locations/winter-island.jpg",
  "settings": [
   "Nature & Environments",
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "Science",
   "Holiday/Theme"
  ],
  "tags": "winter, snow, island, mountains",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Mars",
  "image": "images/locations/mars.jpg",
  "settings": [
   "Space"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "Mars, red planet",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Orbis Mars",
  "image": "images/locations/orbis-mars.jpg",
  "settings": [
   "Space",
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Science"
  ],
  "tags": "Mars, meeting space, futuristic",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Orbis",
  "image": "images/locations/orbis.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "meeting space, futuristic, amphitheater",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Optima Hi Tech",
  "image": "images/locations/optima-hi-tech.jpg",
  "settings": [
   "Meeting & Work Spaces",
   "Science & Labs"
  ],
  "subjects": [
   "Science",
   "Electives"
  ],
  "tags": "technology, futuristic, screens",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Cottage",
  "image": "images/locations/cottage.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "cozy room, house, small group",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Pool House",
  "image": "images/locations/pool-house.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "lounge, pool, small group",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Dusk",
  "image": "images/locations/dusk.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "open space, meeting, sunset",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Floor",
  "image": "images/locations/floor.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "open floor, blank space, sunset",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Freelance",
  "image": "images/locations/freelance.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "office, meeting space",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Headquarters 22",
  "image": "images/locations/headquarters-22.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "office, meeting space, palm trees",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Headquarters 22 (Coworking)",
  "image": "images/locations/headquarters-22-coworking.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "office, coworking, meeting space",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Lobby",
  "image": "images/locations/lobby.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "lobby, entrance, meeting space",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Mountain Forum",
  "image": "images/locations/mountain-forum.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "forum, presentation, mountains",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Mountain Forum (Coworking)",
  "image": "images/locations/mountain-forum-coworking.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "forum, coworking, mountains",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Office",
  "image": "images/locations/office.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "office, meeting space",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Office 23",
  "image": "images/locations/office-23.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "office, meeting space",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Round Office",
  "image": "images/locations/round-office.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "office, round table, meeting space",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Conference Room",
  "image": "images/locations/conference-room.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "conference, meeting, presentation",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Conference 23",
  "image": "images/locations/conference-23.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "conference, meeting, presentation",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Sky Studio (Coworking)",
  "image": "images/locations/sky-studio-coworking.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "studio, coworking, city view",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Sky Studio 23 (Coworking)",
  "image": "images/locations/sky-studio-23-coworking.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "studio, coworking, city view",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Studio",
  "image": "images/locations/studio.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "studio, blank room, presentation",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Workshop Room",
  "image": "images/locations/workshop-room.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "workshop, training, group work",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Workshop Room (Small)",
  "image": "images/locations/workshop-room-small.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "workshop, training, small group",
  "usedIn": [],
  "isNew": false
 },
 {
  "name": "Sky Studio 23",
  "image": "images/locations/sky-studio-23.jpg",
  "settings": [
   "Meeting & Work Spaces"
  ],
  "subjects": [
   "Electives"
  ],
  "tags": "studio, city view, meeting space",
  "usedIn": [],
  "isNew": true
 },
 {
  "name": "Santa's Workshop Classroom",
  "image": "images/locations/santa-s-workshop-classroom.jpg",
  "settings": [
   "Fantasy & Seasonal"
  ],
  "subjects": [
   "Holiday/Theme",
   "English Language Arts"
  ],
  "tags": "Christmas, Santa, North Pole, elves, winter, holiday, classroom",
  "usedIn": [],
  "isNew": true
 },
 {
  "name": "The Victorian Mansion",
  "image": "images/locations/the-victorian-mansion.jpg",
  "settings": [
   "Historic Cities & Towns",
   "Literature Settings"
  ],
  "subjects": [
   "English Language Arts",
   "History"
  ],
  "tags": "Victorian, mansion, 1800s, house, mystery",
  "usedIn": [],
  "isNew": true
 }
];
