/*
  OptimaEd VR Experience Catalog — EXPERIENCES DATA FILE
  ------------------------------------------------------------------
  Edit this file to add or change experiences.
  Each experience is one { ... } block. Copy an existing block to add a new one.

  FIELDS
    name          Experience title
    grades        Any of: "3-5", "6-8", "9-12"
    subjects      Any of: "Math", "English Language Arts", "Foreign Languages",
                  "Science", "History", "Art", "Holiday/Theme", "Electives"
    collection    Optional group label shown as a badge (e.g. "First Time In", "VR Club")
    blurb         One short line for the tile (aim for ~12 words)
    summary       Detailed summary shown when expanded
    activities    List of interactive activities (shown as bullets)
    turnIn        Optional "turn it in" item. Leave "" if none.
    teacherLink   URL to teacher materials. Leave "" until ready.
    image         Thumbnail path, e.g. "images/roman-villa.jpg" (16:9, ~800x450)
    status        "" for ready, or "In development"
    reviewNote    Internal only — NOT shown on the site. Notes to double-check.
*/

window.EXPERIENCES = [

  // ───────────────────────── SCIENCE ─────────────────────────
  {
    name: "Exploring Biomes",
    grades: ["6-8", "9-12"],
    subjects: ["Science"],
    collection: "",
    blurb: "Visit seven biomes, then rebuild each one with the right species.",
    summary: "Students explore seven biomes, observing climate, plants, and landscapes before building out each biome by matching the correct species and descriptions and explaining their choices.",
    activities: [
      "Explore different 360° sphere biomes",
      "Place species in the correct biomes",
      "Optional: bookmark assets so students can further build out the biomes",
      "Add notes and descriptions to each biome"
    ],
    turnIn: "A screenshot of a biome, a class discussion, or annotations that explain and describe the biomes and address key points of emphasis.",
    teacherLink: "",
    image: "images/exploring-biomes-tropical-rain-forest.jpg",
    status: "",
    reviewNote: "Doc title is 'Exploring Biomes: Tropical Rainforest' but summary says seven biomes — confirm title."
  },
  {
    name: "Exploring Oceans",
    grades: ["3-5", "6-8"],
    subjects: ["Science"],
    collection: "",
    blurb: "Dive into a coral reef to meet sharks, rays, dolphins, and turtles.",
    summary: "Students dive beneath the surface to explore coral reefs, sharks, stingrays, dolphins, sea turtles, and reef fish and learn about ocean life. They then apply their learning by sorting what does and does not belong in the ocean and discussing their choices.",
    activities: [
      "Explore coral reefs, sharks, stingrays, dolphins, sea turtles, and reef fish",
      "Grab and interact with ocean objects",
      "Sort what does and does not belong in the ocean",
      "Discuss and justify sorting choices"
    ],
    turnIn: "", teacherLink: "", image: "images/exploring-oceans.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Periodic Table: Metals, Nonmetals & Metalloids",
    grades: ["6-8"],
    subjects: ["Science"],
    collection: "",
    blurb: "Sort, decode, and investigate elements across hands-on periodic table stations.",
    summary: "Students explore the periodic table through interactive VR stations, sorting objects by their properties, decoding mystery words using atomic numbers, and identifying elements in chemical formulas.",
    activities: [
      "Station 1: Sort objects as metal or nonmetal",
      "Station 2: Decode mystery words using atomic numbers",
      "Station 3: How many elements? Identify the elements in chemical formulas"
    ],
    turnIn: "", teacherLink: "", image: "images/g6-periodic-table.jpg", status: "",
    reviewNote: "Designed for Grade 6."
  },
  {
    name: "Body Systems Exploration",
    grades: ["6-8"],
    subjects: ["Science"],
    collection: "",
    blurb: "Tour the human body's major systems and key organs.",
    summary: "Students explore the systems and key organs within the human body.",
    activities: [],
    turnIn: "", teacherLink: "", image: "", status: "In development",
    reviewNote: "Heather: 'I don't think this one is ready to go.' No photo. Grade band is a guess."
  },
  {
    name: "Anatomy & Physiology 1.01: Organ Systems",
    grades: ["9-12"],
    subjects: ["Science"],
    collection: "Anatomy & Physiology",
    blurb: "Label organ systems on a 3D human and connect form to function.",
    summary: "Students explore a 3D human figure to identify organ systems and levels of organization, placing labels on visible structures and connecting form to function through their observations.",
    activities: [
      "Walk around the figure and notice what you can and can't name; record observations with sticky notes on a pinboard",
      "Move sticky notes with system names onto the figure where you see a structure that belongs to that system",
      "Place level cards (cellular, tissue, organ, organismal) on the figure",
      "Pick three structures (one you know, one you guess, one you can't name yet) and make a sticky note for each: what it is, its organ system, and what its shape suggests about its function",
      "Write a sticky-note question about the structure you can't name"
    ],
    turnIn: "Export the pinboard with your sticky notes and upload it to Canvas.",
    teacherLink: "", image: "images/a-p-1-01.jpg", status: "",
    reviewNote: "Confirm subtitle."
  },
  {
    name: "Anatomy & Physiology 1.02: Planes & Body Cavities",
    grades: ["9-12"],
    subjects: ["Science"],
    collection: "Anatomy & Physiology",
    blurb: "Explore anatomical planes and practice directional terms on a 3D body.",
    summary: "Students interact with a 3D human figure to explore anatomical planes and body cavities, then practice directional vocabulary by placing and self-checking labels on the body.",
    activities: [
      "Explore anatomical planes and body cavities on a 3D figure",
      "Place directional-vocabulary labels on the body",
      "Self-check label placement"
    ],
    turnIn: "", teacherLink: "", image: "images/a-p-1-02.jpg", status: "",
    reviewNote: "Confirm subtitle."
  },
  {
    name: "Chemical vs. Physical Changes",
    grades: ["3-5", "6-8"],
    subjects: ["Science"],
    collection: "",
    blurb: "Investigate a mysterious lab and sort chemical from physical changes.",
    summary: "Students enter a mysterious laboratory to investigate different transformations, sorting them as chemical or physical changes and using evidence from their observations to explain their choices.",
    activities: [
      "Investigate transformations in a mysterious laboratory",
      "Sort each transformation as a chemical or physical change",
      "Talk to Dr. Victor to complete the clue sheet"
    ],
    turnIn: "Optional: the completed clue sheet or a lab write-up.",
    teacherLink: "", image: "images/chemical-vs-physical-change.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Circuit Challenge",
    grades: ["3-5", "6-8"],
    subjects: ["Science"],
    collection: "",
    blurb: "Wire a battery, bulb, and wires to light up a complete circuit.",
    summary: "Students build a complete circuit in VR by connecting a battery, wires, and a light bulb, discovering firsthand how a closed circuit lights the bulb while an open circuit does not.",
    activities: [
      "Connect a battery, wires, and a light bulb",
      "Compare open and closed circuits"
    ],
    turnIn: "", teacherLink: "", image: "images/circuit-challenge.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Animal Cell",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["Science"],
    collection: "",
    blurb: "Travel inside a 3D animal cell to see its organelles up close.",
    summary: "Students travel through a 3D animal cell, exploring labeled structures such as the nucleus, mitochondria, and Golgi apparatus while observing their size, shape, and location from different viewpoints.",
    activities: [
      "Travel through a 3D animal cell",
      "Explore labeled organelles such as the nucleus, mitochondria, and Golgi apparatus",
      "Compare size, shape, and location from different viewpoints"
    ],
    turnIn: "", teacherLink: "", image: "images/animal-cell.jpg", status: "",
    reviewNote: "Heather's doc comment: big audio files grouped in the center of the room — check before release."
  },
  {
    name: "Plant Cell Discovery Walk",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["Science"],
    collection: "",
    blurb: "Walk through a 3D plant cell and hear how each part works.",
    summary: "Students explore 3D plant cells, examine individual cell structures, and listen to short audio explanations to discover how each part functions and contributes to keeping the cell alive.",
    activities: [
      "Explore 3D plant cells",
      "Examine individual cell structures",
      "Listen to short audio explanations of each part's function"
    ],
    turnIn: "", teacherLink: "", image: "images/plant-cell-discovery-walk.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Bone Detectives in the Lab",
    grades: ["3-5"],
    subjects: ["Science"],
    collection: "",
    blurb: "Become bone detectives exploring owl and human skeletons.",
    summary: "In this 4th grade VR lesson, students become bone detectives as they explore owl and human skeletons, examine and manipulate 3D bones, and explain how bone structure helps living things move and survive.",
    activities: [
      "Explore owl and human skeletons",
      "Examine and manipulate individual 3D bones",
      "Explain how bone structure helps living things move and survive"
    ],
    turnIn: "", teacherLink: "", image: "images/bone-detectives-in-the-lab.jpg", status: "",
    reviewNote: "Renamed from 'Animal Anatomy: Bone Discovery' to match the doc."
  },
  {
    name: "Forces & Newton's Laws",
    grades: ["6-8"],
    subjects: ["Science"],
    collection: "",
    blurb: "Rockets, skateparks, coasters, and archery bring Newton's Laws to life.",
    summary: "Students explore four interactive VR stations—a rocket launchpad, skatepark, roller coaster, and archery range—to investigate forces, Newton's Laws of Motion, action-reaction pairs, and potential and kinetic energy through real-world challenges.",
    activities: [
      "Rocket launchpad station",
      "Skatepark station",
      "Roller coaster station",
      "Archery range station",
      "Answer each station's discussion question and justify the response"
    ],
    turnIn: "", teacherLink: "", image: "images/g6-forces-and-newtons-law.jpg", status: "",
    reviewNote: "Designed for Grade 6."
  },
  {
    name: "Extreme Weather: Flooding and Tornadoes",
    grades: ["3-5"],
    subjects: ["Science"],
    collection: "",
    blurb: "Watch a flood turn into a tornado, then compare the damage.",
    summary: "Students experience the powerful effects of extreme weather in an immersive simulation that begins with flooding and transitions into a tornado. They observe how rising water and powerful winds change the surrounding environment, then use evidence gathered throughout the simulation to compare the effects of flooding and tornadoes and explore how extreme weather can impact communities.",
    activities: [
      "Observe Flooding: explore how rising water affects the surrounding environment",
      "Observe a Tornado: witness how powerful winds transform the environment as the simulation progresses",
      "See, Think, Wonder: use the interactive pinboard to record observations, share interpretations, and develop questions about extreme weather",
      "Compare and Discuss: use evidence from the simulation to compare flooding and tornadoes and their impact on communities"
    ],
    turnIn: "Export the See, Think, Wonder pinboard and upload it.",
    teacherLink: "", image: "images/extreme-weather.jpg", status: "",
    reviewNote: "New in this update. Designed for Grade 4. Doc subjects: Science, Earth Science, Environmental Science (all filed under Science)."
  },
  {
    name: "Cellular Reactions: Exploring Osmosis",
    grades: ["9-12"],
    subjects: ["Science"],
    collection: "",
    blurb: "Predict and watch red blood cells swell, shrink, or hold steady.",
    summary: "Students become cellular scientists, investigating how different solutions affect red blood cells. They predict and observe how cells swell, shrink, or maintain their shape in hypotonic, hypertonic, and isotonic environments, then use evidence to explain how water movement across the cell membrane affects cell size.",
    activities: [
      "Predict and Experiment: examine healthy red blood cells, predict how each solution will affect them, and place solution bottles in the testing area to run the experiment",
      "Observe Cell Changes: visit three stations to see cells swell, shrink, or keep their size",
      "Explain Your Findings: use observations to explain how water movement affects cell size and support conclusions about osmosis"
    ],
    turnIn: "",
    teacherLink: "", image: "images/cellular-reactions-osmosis.jpg", status: "",
    reviewNote: "New in this update. Designed for Grade 10. Doc subjects: Biology, Life Science (filed under Science)."
  },

  // ───────────────────── HISTORY & SOCIAL STUDIES ─────────────────────
  {
    name: "Regions of Georgia",
    grades: ["3-5", "6-8"],
    subjects: ["History", "Science"],
    collection: "",
    blurb: "Explore and compare Georgia's five geographic regions.",
    summary: "Students explore immersive locations across Georgia's five geographic regions, using See, Think, Wonder prompts and vocabulary to identify key features and compare the regions.",
    activities: [
      "Visit locations in each of Georgia's five geographic regions",
      "Respond to See, Think, Wonder prompts",
      "Use vocabulary to identify and compare key features"
    ],
    turnIn: "", teacherLink: "", image: "images/regions-of-ga.jpg", status: "",
    reviewNote: "Doc lists no grade band — still a guess."
  },
  {
    name: "Revolutionary War Timeline",
    grades: ["3-5"],
    subjects: ["History"],
    collection: "",
    blurb: "Walk the American Revolution timeline and talk with AI George Washington.",
    summary: "Students view key events of the American Revolution, exploring Virginia's role from growing tensions with Britain through independence and the victory at Yorktown, including an interaction with AI George Washington.",
    activities: [
      "Discuss key events during a timeline walk",
      "Explore Virginia's role from rising tensions to Yorktown",
      "Talk with AI George Washington",
      "Option: spawn sticky notes or create annotations along the timeline"
    ],
    turnIn: "", teacherLink: "", image: "images/g4-revolutionary-timeline.jpg", status: "",
    reviewNote: "Designed for Grade 4."
  },
  {
    name: "Hidden Figures, Part 1: Getting Off the Ground",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["History", "English Language Arts", "Math"],
    collection: "Hidden Figures",
    blurb: "Part 1 of 3: what had to be calculated before the rocket could launch?",
    summary: "Part 1 of The Math Behind the Moon Landing. Students journey from liftoff toward the Moon, exploring how calculations for trajectory, speed, fuel, and timing were critical to space travel, and meet Katherine Johnson as one of the mathematicians whose calculations helped get rockets safely off the ground.",
    activities: [
      "Discuss: What do you think had to be calculated before this rocket could launch?",
      "Outside VR: \"Guess the Number\" warm-up with real Saturn V facts (363 feet tall, 7.5 million pounds of thrust)",
      "Introduce Katherine Johnson and her role in launch calculations"
    ],
    turnIn: "", teacherLink: "", image: "images/hidden-figures-1.jpg", status: "",
    reviewNote: "Part subtitles are mine — confirm. Doc says '5-8' (mapped to 6-8) and History, ELA; I also kept Math so it shows in Math filters."
  },
  {
    name: "Hidden Figures, Part 2: Aiming at a Moving Target",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["History", "English Language Arts", "Math"],
    collection: "Hidden Figures",
    blurb: "Part 2 of 3: how do you aim at a Moon that's always moving?",
    summary: "Part 2 of The Math Behind the Moon Landing. Students consider how mission planners aimed a spacecraft at a Moon that is always moving, connecting the idea of calculating a target's future position to Katherine Johnson's trajectory work at NASA.",
    activities: [
      "Discuss: The Earth and Moon are both moving. How do you aim at something that's moving?",
      "Outside VR: one student walks slowly across the room while another aims a soft toss at where the walker will be",
      "Connect the toss to Katherine Johnson's trajectory calculations"
    ],
    turnIn: "", teacherLink: "", image: "images/hidden-figures-2.jpg", status: "",
    reviewNote: "Part subtitles and summaries drafted from the doc's activities — confirm."
  },
  {
    name: "Hidden Figures, Part 3: Landing Safely",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["History", "English Language Arts", "Math"],
    collection: "Hidden Figures",
    blurb: "Part 3 of 3: why the landing math had to be exactly right.",
    summary: "Part 3 of The Math Behind the Moon Landing. Students watch the Moon landing and consider what had to be calculated for a safe touchdown, why astronauts' safety depended on getting the math exactly right, and how Katherine Johnson's work made it possible.",
    activities: [
      "Watch the Moon landing",
      "Discuss: What needs to be calculated before you can land safely?",
      "Discuss: What could go wrong if the landing speed was calculated incorrectly?",
      "Discuss: Why did the astronauts' safety depend on getting the math exactly right?"
    ],
    turnIn: "", teacherLink: "", image: "images/hidden-figures-3.jpg", status: "",
    reviewNote: "Part subtitles and summaries drafted from the doc's activities — confirm."
  },
  {
    name: "Harriet Tubman: A Conversation at Home",
    grades: ["3-5"],
    subjects: ["History"],
    collection: "",
    blurb: "Visit Harriet Tubman's home and talk with her AI character.",
    summary: "Students step into Harriet Tubman's home and interact with an AI character to learn about her life, experiences, and role in the Underground Railroad through guided questions and conversation.",
    activities: [
      "Explore Harriet Tubman's home",
      "Ask an AI Harriet Tubman guided questions about her life"
    ],
    turnIn: "", teacherLink: "", image: "images/harriet-tubman.jpg", status: "",
    reviewNote: "Doc lists no grade band — still a guess."
  },
  {
    name: "Harriet Tubman: The Freedom Trail",
    grades: ["6-8", "9-12"],
    subjects: ["History", "English Language Arts"],
    collection: "",
    blurb: "Follow the North Star along a VR Freedom Trail.",
    summary: "Students journey through an interactive VR Freedom Trail, using the North Star to navigate, exploring the Underground Railroad, and investigating Harriet Tubman's resistance through hands-on activities. They conclude by speaking with a Harriet Tubman AI character and using historical evidence to answer the question, \"Who freed the enslaved?\"",
    activities: [
      "Use a star chart to identify Polaris and place a marker in the correct direction",
      "Match four historical evidence cards to their contributions to the fight for freedom",
      "Match three evidence cards to the type of action they represent (perseverance, liberation, military resistance)",
      "Talk with AI Harriet Tubman"
    ],
    turnIn: "Who freed the enslaved? Explain your answer using at least two pieces of evidence from the Freedom Trail.",
    teacherLink: "", image: "images/harriet-tubman-resistance.jpg", status: "",
    reviewNote: "Doc title: 'Harriet Tubman Freedom and Resistance'."
  },
  {
    name: "Greek Mythology Journey",
    grades: ["3-5", "6-8"],
    subjects: ["History", "English Language Arts"],
    collection: "",
    blurb: "Climb Mount Olympus and complete challenges with six Greek gods.",
    summary: "Students journey to Mount Olympus, completing interactive challenges as they encounter Zeus, Poseidon, Hephaestus, Apollo, Demeter, and Persephone and discover each god's symbols, powers, and role in Greek mythology.",
    activities: [
      "Rebuild the statue of Poseidon",
      "Work with Persephone to restore Demeter's garden",
      "Bring Hephaestus's forge to life with the torch",
      "Interact with items to hear more about Apollo"
    ],
    turnIn: "", teacherLink: "", image: "images/greek-mythology-journey.jpg", status: "",
    reviewNote: "Doc lists no grade band — still a guess."
  },
  {
    name: "Mongol Invasion",
    grades: ["6-8", "9-12"],
    subjects: ["History"],
    collection: "",
    blurb: "Defend the Great Wall of China against Genghis Khan in 1211 AD.",
    summary: "Students step onto the Great Wall of China in 1211 AD, where they repair damage, identify weak points, prepare defenses, and experience an approaching Mongol attack while learning about Genghis Khan and the strengths of the Mongol army.",
    activities: [
      "Repair the wall by moving blocks to reinforce openings",
      "Mark weak spots with markers",
      "Find objects to prepare the catapults",
      "Experience an approaching Mongol attack"
    ],
    turnIn: "", teacherLink: "", image: "images/mongol-invasion.jpg", status: "",
    reviewNote: "A second photo (images/mongol-invasion-1.jpg) is also available."
  },
  {
    name: "Ancient China: Great Wall Trivia Walk",
    grades: ["6-8"],
    subjects: ["History"],
    collection: "",
    blurb: "Walk the Great Wall of China and answer trivia along the way.",
    summary: "Students explore the Great Wall of China on a guided walk, answering trivia questions along the way.",
    activities: [
      "Guided walk along the Great Wall",
      "Answer trivia questions at stops along the wall"
    ],
    turnIn: "", teacherLink: "", image: "images/ancient-china-trivia.jpg", status: "",
    reviewNote: "New in this update. Title expanded from 'Ancient China' — confirm."
  },
  {
    name: "Building a Settlement",
    grades: ["6-8", "9-12"],
    subjects: ["History"],
    collection: "",
    blurb: "Choose the best spot for a settlement and defend it with evidence.",
    summary: "Students are given instructions to choose the best location for a new settlement based on factors such as water, agriculture, protection, transportation, and trade. The experience includes a student-created example showing how they can use evidence to build and defend their choice.",
    activities: [
      "Evaluate locations for water, agriculture, protection, transportation, and trade",
      "Spawn assets to build their own settlement",
      "Review a student-created example of an evidence-based choice"
    ],
    turnIn: "Defend the chosen settlement location using evidence.",
    teacherLink: "", image: "images/building-a-settlement.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Night by Elie Wiesel",
    grades: ["6-8", "9-12"],
    subjects: ["History", "English Language Arts"],
    collection: "",
    blurb: "Trace Elie Wiesel's journey through key places of the Holocaust.",
    summary: "Students journey through key locations from Elie Wiesel's life and Holocaust experience, using immersive 360° environments, historical visuals, and a map to trace his journey, ending with an opportunity to hear Wiesel read \"Never Shall I Forget.\"",
    activities: [
      "Visit key locations through 360° environments and historical visuals",
      "Trace Wiesel's journey on a map",
      "Listen to Wiesel read \"Never Shall I Forget\""
    ],
    turnIn: "", teacherLink: "", image: "", status: "",
    reviewNote: "No photo yet."
  },
  {
    name: "Sacred Spaces Across Traditions of Faith",
    grades: ["6-8", "9-12"],
    subjects: ["History"],
    collection: "",
    blurb: "Visit sacred spaces worldwide and compare traditions across cultures.",
    summary: "Students journey through immersive 360° sacred and cultural spaces from around the world, exploring how different belief systems and cultures are reflected in their spaces and traditions while comparing similarities and differences across sites.",
    activities: [
      "Visit 360° sacred and cultural spaces from around the world",
      "Interact with short video clips at each site",
      "Compare similarities and differences across sites"
    ],
    turnIn: "", teacherLink: "", image: "images/sacred-spaces.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Harlem Renaissance",
    grades: ["6-8", "9-12"],
    subjects: ["History", "Art", "English Language Arts"],
    collection: "",
    blurb: "A scavenger hunt through the art, music, and poetry of Harlem.",
    summary: "Students journey through Harlem Renaissance art, music, poetry, and landmarks, completing a scavenger hunt as they closely observe works by influential artists and writers and explore the cultural impact of the era.",
    activities: [
      "Complete a scavenger hunt through Harlem Renaissance landmarks",
      "Closely observe works by influential artists and writers",
      "Explore the era's art, music, and poetry"
    ],
    turnIn: "", teacherLink: "", image: "images/harlem-renaissance-1.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Roman Villa",
    grades: ["6-8"],
    subjects: ["History"],
    collection: "",
    blurb: "Step inside a Roman villa and discover everyday Roman life.",
    summary: "Students step inside a Roman villa to experience daily life, exploring spaces such as the kitchen, dining room, bedroom, and Roman baths, interacting with objects to discover how Roman architecture and culture shaped everyday life.",
    activities: [
      "Explore the kitchen, dining room, bedroom, and Roman baths",
      "Interact with everyday objects to learn about Roman culture"
    ],
    turnIn: "", teacherLink: "", image: "images/roman-villa.jpg", status: "",
    reviewNote: "Doc lists no grade band — still a guess."
  },
  {
    name: "World War I: Trench Warfare",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["History"],
    collection: "",
    blurb: "Step into a WWI trench to understand soldiers' experiences.",
    summary: "Students step inside a WWI trench to empathize with the soldiers of WWI and understand more of what trench warfare looked and felt like.",
    activities: [
      "Explore a recreated WWI trench",
      "Teleport to see No Man's Land",
      "Learn more about soldiers' uniforms"
    ],
    turnIn: "", teacherLink: "", image: "images/ww1-trench-warfare.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Ancient Egypt: Mummification",
    grades: ["3-5", "6-8"],
    subjects: ["History"],
    collection: "",
    blurb: "Find hidden organs and match them to the right canopic jars.",
    summary: "Students journey through Ancient Egypt to explore the mummification process, searching for four hidden organs and matching each to its correct canopic jar while discovering ancient Egyptian beliefs about the afterlife. Students conclude by sharing something they learned through a collaborative reflection activity.",
    activities: [
      "Search for four hidden organs",
      "Match each organ to its correct canopic jar",
      "Share learning in a collaborative reflection"
    ],
    turnIn: "Optional: create a note or label in VR (or write outside the headset) about one thing you learned about mummification or how ancient Egyptians prepared for the afterlife.",
    teacherLink: "", image: "images/ancient-egypt-mummification.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Civil Rights Tour",
    grades: ["3-5", "6-8"],
    subjects: ["History"],
    collection: "",
    blurb: "Visit three pivotal places in the Civil Rights Movement.",
    summary: "Students journey through three pivotal locations of the Civil Rights Movement, exploring Ruby Bridges and school desegregation, the Nashville sit-ins and nonviolent protest, and Martin Luther King Jr.'s legacy at the Lorraine Motel through computer-generated scenes, 360° imagery, audio, and reflection.",
    activities: [
      "Ruby Bridges and school desegregation",
      "The Nashville sit-ins and nonviolent protest",
      "Martin Luther King Jr.'s legacy at the Lorraine Motel",
      "Reflection prompts"
    ],
    turnIn: "", teacherLink: "", image: "images/civil-rights-tour.jpg", status: "",
    reviewNote: "Doc lists no grade band — still a guess."
  },
  {
    name: "Frederick Douglass",
    grades: ["9-12"],
    subjects: ["History", "English Language Arts"],
    collection: "",
    blurb: "Witness Douglass's 1852 Fourth of July address in Corinthian Hall.",
    summary: "Students step inside historic Corinthian Hall to experience Frederick Douglass's powerful 1852 Fourth of July address, explore the contradictions between American independence and slavery, and connect his call for freedom and equality to the present day.",
    activities: [
      "Sort background information and artifacts onto four boards",
      "Listen to the speech inside Corinthian Hall",
      "Discuss the speech as a group"
    ],
    turnIn: "How did Frederick Douglass use the Fourth of July to expose contradictions in American freedom? Explain why he delivered the speech, support your interpretation with evidence from his words and historical context, and identify one connection and one difference between his argument and a contemporary issue.",
    teacherLink: "", image: "images/frederick-douglass.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Oregon Trail: The Journey Begins",
    grades: ["3-5", "6-8"],
    subjects: ["History"],
    collection: "",
    blurb: "Pack your wagon in 1846 and decide what to leave behind.",
    summary: "Students travel back to 1846 and step into the role of pioneers heading west on the Oregon Trail. They decide which supplies to keep as they face river crossings, mountain passes, and limited resources, exploring how geography and difficult choices shaped westward migration.",
    activities: [
      "Pack Your Wagon: choose six essential supplies from eight available items",
      "River Crossing: navigate a challenging crossing and decide which two supplies to leave behind",
      "Mountain Pass: face difficult terrain and approaching winter while narrowing supplies to three essentials",
      "Reach Oregon: evaluate the remaining supplies and reflect on how those choices affect survival and starting a new home"
    ],
    turnIn: "",
    teacherLink: "", image: "images/oregon-trail.jpg", status: "",
    reviewNote: "New in this update. Doc says grades 4-7 (spans 3-5 and 6-8). Doc subjects: Social Studies, U.S. History, Geography (filed under History)."
  },

  // ───────────────────────── MATH ─────────────────────────
  {
    name: "Math Visualizers",
    grades: ["6-8", "9-12"],
    subjects: ["Math"],
    collection: "",
    blurb: "Graph equations in 3D space — customizable by the teacher.",
    summary: "Students step into an outdoor learning environment where teachers can use interactive math visualizers to explore the x-, y-, and z-axes and visualize equations in 3D space. Teachers can customize the experience by adding their own instructions, equations, and learning tasks.",
    activities: [
      "Explore the x-, y-, and z-axes",
      "Visualize equations in 3D space",
      "Teacher-customizable instructions, equations, and tasks"
    ],
    turnIn: "", teacherLink: "", image: "images/math-visualisers.jpg", status: "",
    reviewNote: "Doc lists no grade band — still a guess."
  },
  {
    name: "Geometric Shapes",
    grades: ["3-5"],
    subjects: ["Math"],
    collection: "",
    blurb: "Hunt for quadrilaterals and triangles on Mt. Olympus and sort them.",
    summary: "Students enter Mt. Olympus and search for trapezoids, rectangles, squares, and triangles. After they find each of the shapes, they place them in the correct category. Then they can explore various types of shapes using the Tool Table.",
    activities: [
      "Search for trapezoids, rectangles, squares, and triangles",
      "Sort each shape into the correct category",
      "Explore more shapes at the Tool Table"
    ],
    turnIn: "", teacherLink: "", image: "images/g3-geometric-shapes.jpg", status: "",
    reviewNote: "Designed for Grade 3. Previously titled 'Sort the Shape'."
  },
  {
    name: "Multiplication Practice: Market & Bank",
    grades: ["3-5"],
    subjects: ["Math"],
    collection: "",
    blurb: "Fill farmer's market orders, exchange money, then go shopping.",
    summary: "Students visit a farmer's market and the bank as they practice their multiplication skills, showing their work with interactive dollars before spending what they've earned at the store.",
    activities: [
      "Stage 1: Complete customer orders at the farmer's market, showing work with interactive dollars",
      "Stage 2: Complete money exchange problems at the bank",
      "Stage 3: Take cash into the store and spend it on items"
    ],
    turnIn: "", teacherLink: "", image: "images/g3-multiplication-practice.jpg", status: "",
    reviewNote: "New in this update. Designed for Grade 3. Title expanded from 'G3 Multiplication Practice' — confirm."
  },

  // ───────────────────────── ELA ─────────────────────────
  {
    name: "Internal and External Traits",
    grades: ["3-5"],
    subjects: ["English Language Arts"],
    collection: "",
    blurb: "Build a character, then look deeper at who they are inside.",
    summary: "Students build a character using external traits they can see, then discover that understanding who a character is on the inside requires looking at internal traits and evidence from their actions, such as being kind, brave, honest, or determined.",
    activities: [
      "Build a character using external traits",
      "Identify internal traits using evidence from the character's actions"
    ],
    turnIn: "", teacherLink: "", image: "", status: "In development",
    reviewNote: "Heather's doc comment: 'I don't see this one' — confirm the room exists before release. No photo."
  },
  {
    name: "Color in The Great Gatsby",
    grades: ["9-12"],
    subjects: ["English Language Arts"],
    collection: "",
    blurb: "Collect color symbolism in Gatsby's world and defend a claim.",
    summary: "Students step into Gatsby's world to investigate recurring colors and symbolism, collecting and sorting evidence before returning to the green light to make and defend a claim about Gatsby's pursuit of Daisy, the future, and the American Dream.",
    activities: [
      "Collect objects and place them at their color station",
      "Choose an object and explain its deeper meaning using evidence from the novel",
      "Return to the green light to make a claim"
    ],
    turnIn: "A claim about Gatsby's pursuit of Daisy, the future, and the American Dream, defended with evidence.",
    teacherLink: "", image: "images/color-in-the-great-gatsby.jpg", status: "",
    reviewNote: "Turn-in item inferred from summary — confirm."
  },
  {
    name: "The Mystery of Dr. Victor's Laboratory",
    grades: ["3-5"],
    subjects: ["English Language Arts"],
    collection: "",
    blurb: "Search an abandoned lab for clues and defend your inference.",
    summary: "Students enter Dr. Victor's abandoned laboratory as evidence investigators, searching for hidden clues to determine what happened before his mysterious disappearance. They examine and interact with evidence, choose a theory, and defend their inference using two pieces of evidence from the lab.",
    activities: [
      "Find: search the lab for hidden clues",
      "Investigate: examine and interact with evidence",
      "Connect: choose a theory about Dr. Victor's disappearance",
      "Explain: defend the inference"
    ],
    turnIn: "An inference defended with two pieces of evidence from the lab.",
    teacherLink: "", image: "images/mystery-of-dr-victor-lab.jpg", status: "",
    reviewNote: "Turn-in inferred — confirm. Also tag Holiday/Theme?"
  },
  {
    name: "Story Detectives: The Missing Halloween Story",
    grades: ["3-5"],
    subjects: ["English Language Arts", "Holiday/Theme"],
    collection: "",
    blurb: "Find five story clues in the Forgotten Village and retell the tale.",
    summary: "Students explore the Forgotten Village to find five hidden story clues, bring them back, and work together to sequence the events and retell the story using first, next, then, and last.",
    activities: [
      "Find five hidden story clues in the Forgotten Village",
      "Sequence the events as a group",
      "Retell the story using first, next, then, and last"
    ],
    turnIn: "", teacherLink: "", image: "images/find-the-story.jpg", status: "",
    reviewNote: "Working title: 'Find the story, a Halloween mystery.'"
  },
  {
    name: "Spooky Description Writing",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["English Language Arts", "Holiday/Theme"],
    collection: "First Time In",
    blurb: "Explore a spooky world and turn your senses into descriptive writing.",
    summary: "Students freely explore a spooky VR environment, choose a location that catches their attention, and closely observe its sights, sounds, feelings, and mood before using those observations to write a descriptive paragraph that brings the setting to life.",
    activities: [
      "Freely explore a spooky VR environment",
      "Choose a location and observe sights, sounds, feelings, and mood"
    ],
    turnIn: "A descriptive paragraph that brings the chosen setting to life.",
    teacherLink: "", image: "images/spooky-descriptive-writing.jpg", status: "",
    reviewNote: "Doc labels this 'First Time In' — added to that collection. Turn-in line in doc is unfinished ('Turn it in- a'); confirm."
  },
  {
    name: "The House on Mango Street",
    grades: ["6-8", "9-12"],
    subjects: ["English Language Arts", "History"],
    collection: "",
    blurb: "Explore the Chicago communities behind Esperanza's story.",
    summary: "Students explore the historical and social context behind The House on Mango Street, traveling through Chicago's Mexican American communities to examine migration, neighborhood life, murals, culture, identity, and resilience and connect these experiences back to Esperanza's story.",
    activities: [
      "Travel through Chicago's Mexican American communities",
      "Examine migration, neighborhood life, murals, and culture",
      "Connect what they see back to Esperanza's story"
    ],
    turnIn: "", teacherLink: "", image: "images/house-on-mango-street.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Animal Farm",
    grades: ["9-12"],
    subjects: ["English Language Arts", "History"],
    collection: "",
    blurb: "A VR gallery walk linking Animal Farm to the Russian Revolution.",
    summary: "Students move through a VR gallery walk connecting key moments from Animal Farm to the Russian Revolution and Stalinist era, comparing scenes with historical artwork and propaganda while reflecting on themes of power, propaganda, fear, and corruption.",
    activities: [
      "Walk through a VR gallery of key moments from the novel",
      "Compare scenes with historical artwork and propaganda",
      "Discuss each panel's question, e.g. \"What is the danger of putting all faith in a set of rules?\""
    ],
    turnIn: "", teacherLink: "", image: "images/animal-farm.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "Esperanza Rising",
    grades: ["3-5", "6-8"],
    subjects: ["English Language Arts", "History"],
    collection: "",
    blurb: "Contrast Esperanza's hacienda life with a California labor camp.",
    summary: "Students journey through Esperanza's changing world, exploring the contrast between her privileged life on a Mexican hacienda and the difficult conditions of a California migrant labor camp. Through interactive objects, historical sources, and environmental clues, students connect Esperanza's experiences to themes of resilience, dignity, hardship, and hope during the Great Depression.",
    activities: [
      "Explore Esperanza's hacienda and a migrant labor camp",
      "Examine interactive objects, historical sources, and environmental clues",
      "Connect her experiences to themes of resilience and hope"
    ],
    turnIn: "", teacherLink: "", image: "images/esperanza-rising.jpg", status: "",
    reviewNote: "Doc says grades 5-8 (spans 3-5 and 6-8)."
  },
  {
    name: "Shakespeare's Globe Theatre",
    grades: ["9-12"],
    subjects: ["English Language Arts", "History"],
    collection: "",
    blurb: "Step inside the Globe and meet Shakespeare himself.",
    summary: "Students step inside a recreation of the Globe Theatre, view photographs of the real Globe, and interact with Shakespeare to explore the theatre, his life, and his work.",
    activities: [
      "Explore a recreation of the Globe Theatre",
      "View photographs of the real Globe",
      "Interact with AI William Shakespeare"
    ],
    turnIn: "", teacherLink: "", image: "images/shakespeare-globe-theater.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "The Wind in the Willows",
    grades: ["3-5"],
    subjects: ["English Language Arts"],
    collection: "",
    blurb: "Meet Mole, Badger, and Toad while learning to move in VR.",
    summary: "Students explore The Wind in the Willows while practicing how to move through VR, using a map of the UK and discovering characters like Mole, Water Vole, Badger, and Toad throughout the environment.",
    activities: [
      "Practice moving through VR",
      "Use a map of the UK",
      "Discover Mole, Water Vole, Badger, and Toad"
    ],
    turnIn: "", teacherLink: "", image: "images/wind-in-the-willows.jpg", status: "",
    reviewNote: "Doc lists no grade band — still a guess."
  },
  {
    name: "Rick Riordan Interview",
    grades: ["3-5", "6-8"],
    subjects: ["English Language Arts"],
    collection: "Author Interviews",
    blurb: "Interview AI Rick Riordan about writing and his bestselling books.",
    summary: "Students interview an AI Rick Riordan about becoming an author and his bestselling books.",
    activities: [
      "Interview AI Rick Riordan about becoming an author",
      "Ask about his bestselling books"
    ],
    turnIn: "", teacherLink: "", image: "images/rick-riordan.jpg", status: "",
    reviewNote: "New in this update. Summary is short — add more if available."
  },
  {
    name: "Holly Black Interview",
    grades: ["9-12"],
    subjects: ["English Language Arts"],
    collection: "Author Interviews",
    blurb: "Interview AI author Holly Black about her novels.",
    summary: "Students interview an AI Holly Black about her novels.",
    activities: [
      "Interview AI Holly Black about her novels"
    ],
    turnIn: "", teacherLink: "", image: "images/holly-black.jpg", status: "",
    reviewNote: "New in this update. Summary is short — add more if available."
  },

  // ───────────────────────── WORLD LANGUAGE ─────────────────────────
  {
    name: "Restaurant Role-Play",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["Foreign Languages"],
    collection: "",
    blurb: "Order and serve in any language — menus are teacher-customizable.",
    summary: "Students step into a restaurant environment where they take turns playing the roles of customer and server, practicing conversational language as they order and take orders. Teachers can customize the experience by adding their own language-specific menus and food items.",
    activities: [
      "Role-play as customer and server",
      "Practice ordering and taking orders",
      "Teacher-added language-specific menus and food items"
    ],
    turnIn: "", teacherLink: "", image: "", status: "",
    reviewNote: "No photo yet."
  },
  {
    name: "From African Masks to Cubism",
    grades: ["6-8", "9-12"],
    subjects: ["Art", "Foreign Languages"],
    collection: "",
    blurb: "Trace Cubism from African masks — in English and Spanish.",
    summary: "Students explore the connection between African masks, geometry, and Cubism through an experience presented in both English and Spanish, identifying shapes and patterns before using geometric forms to build their own Cubist-inspired face and explain their design choices. They interact with Pablo Picasso in Spanish and explore the Guggenheim museums and how Cubism impacted modern-day architecture.",
    activities: [
      "Explore masks and artwork, looking for shapes, symmetry, and abstraction",
      "Sort the masks",
      "Spawn and color shapes to overlay on artwork",
      "Talk with AI Pablo Picasso in Spanish",
      "Explore the Guggenheim museums and Cubism's influence on architecture"
    ],
    turnIn: "", teacherLink: "", image: "images/picasso-cubism.jpg", status: "",
    reviewNote: "Removed Math tag to match the doc (Language, Art)."
  },
  {
    name: "Regions of France",
    grades: ["6-8", "9-12"],
    subjects: ["Foreign Languages", "History"],
    collection: "",
    blurb: "Tour France's regions and compare their landmarks and traditions.",
    summary: "Students travel across different regions of France, exploring regional landmarks, geography, culture, and traditions through audio and interactive elements before comparing what makes each region unique.",
    activities: [
      "Explore 360° spheres for each region",
      "Teleport to regions on the map",
      "Match city postcards to their regions",
      "Interact with audio and text",
      "Retrieve items from the spheres, place them on the map, and explain why they represent the region"
    ],
    turnIn: "", teacherLink: "", image: "images/regions-of-france.jpg", status: "",
    reviewNote: "Doc says Geography + World Language; Geography is filed under History."
  },
  {
    name: "Post-AP Chinese, Part 1: Grottoes & the Potala Palace",
    grades: ["9-12"],
    subjects: ["Foreign Languages", "History"],
    collection: "",
    blurb: "Advanced Chinese through China's great grottoes and the Potala Palace.",
    summary: "Students explore China's Four Great Buddhist Grottoes and the Potala Palace in Tibet, using immersive environments to examine Chinese history, art, architecture, religion, geography, and cultural heritage while strengthening advanced Chinese-language skills through bilingual content and exploration.",
    activities: [
      "Explore the Four Great Buddhist Grottoes",
      "Visit the Potala Palace in Tibet",
      "Engage with bilingual content to build advanced Chinese skills"
    ],
    turnIn: "", teacherLink: "", image: "images/ap-chinese-part-1.jpg", status: "",
    reviewNote: ""
  },
  {
    name: "A Day in Paris",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["Foreign Languages"],
    collection: "",
    blurb: "Spend a day in Paris: café snapshots and French in 360°.",
    summary: "Students spend a day in Paris, interacting with items and visiting 360° spheres while practicing the French they know.",
    activities: [
      "Learn to take a screenshot, then photograph a friend holding a café or croissant",
      "Explore 360° spheres and identify things you know in French"
    ],
    turnIn: "", teacherLink: "", image: "images/day-in-paris.jpg", status: "",
    reviewNote: "New in this update."
  },

  // ───────────────────────── ART ─────────────────────────
  {
    name: "Exploring the Louvre",
    grades: ["3-5", "6-8"],
    subjects: ["Art"],
    collection: "",
    blurb: "Visit the Louvre's glass pyramid and the Mona Lisa exhibit.",
    summary: "Students explore the courtyard of the Louvre and discuss why the architect chose to combine modern and historic designs with the glass pyramid. At the Mona Lisa exhibit, they observe how the painting is displayed and discuss why so many people travel to see it in particular.",
    activities: [
      "Explore the Louvre courtyard and glass pyramid",
      "Discuss why the architect combined modern and historic designs",
      "Observe how the Mona Lisa is displayed",
      "Discuss why so many people travel to see this painting"
    ],
    turnIn: "", teacherLink: "", image: "images/exploring-the-louvre.jpg", status: "",
    reviewNote: "New in this update."
  },

  // ───────────────────────── EXTRAS / VR CLUB ─────────────────────────
  {
    name: "Spatial Computing Lab",
    grades: ["6-8", "9-12"],
    subjects: ["Electives"],
    collection: "VR Club",
    blurb: "Hands-on challenges in 3D structures, spatial data, and workspace design.",
    summary: "Participants explore how digital information changes when placed in physical space through hands-on challenges that involve reconstructing 3D structures, interpreting spatial data, and redesigning a digital workspace for comfort, usability, and effective interaction.",
    activities: [
      "Reconstruct a structure using shapes from the tool table",
      "Use math visualizers to see how data points change when you add a third dimension",
      "Interact with assets to design an ergonomic workstation"
    ],
    turnIn: "", teacherLink: "", image: "images/spacial-computing-lab.jpg", status: "",
    reviewNote: "Grade bands are a guess."
  },
  {
    name: "Central Bank",
    grades: ["6-8", "9-12"],
    subjects: ["Electives"],
    collection: "VR Club",
    blurb: "Spot phishing and protect data to crack the vault code.",
    summary: "Participants take on an interactive bank security challenge, identifying phishing attempts, protecting sensitive information, and verifying identities to uncover a security code and unlock the vault.",
    activities: [
      "Identify phishing attempts",
      "Protect sensitive information",
      "Verify identities to uncover the vault code"
    ],
    turnIn: "", teacherLink: "", image: "", status: "",
    reviewNote: "Grade bands are a guess. No photo yet."
  },

  // ───────────────────────── FIRST TIME IN ─────────────────────────
  {
    name: "First Time on the Moon",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["Science"],
    collection: "First Time In",
    blurb: "Learn VR basics with a first trip to the lunar surface.",
    summary: "A beginner-friendly introduction to VR tools set on the Moon. Students teleport, enter 360° spheres, grab and resize objects, watch interactive videos, and build with shapes.",
    activities: [
      "Teleport across the lunar surface",
      "Enter 360° spheres",
      "Grab and resize objects",
      "Watch interactive videos",
      "Build with shapes"
    ],
    turnIn: "", teacherLink: "", image: "images/first-time-in-moon.jpg", status: "",
    reviewNote: "Summary drafted from the activity list — confirm. Subject and grades are a guess."
  },
  {
    name: "First Time in France",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["Foreign Languages", "Art"],
    collection: "First Time In",
    blurb: "Learn VR basics while exploring French food, places, and art.",
    summary: "A beginner-friendly introduction to VR tools set in France. Students teleport, grab, draw, and build as they explore French food, vacation destinations, regions, and art, finishing by designing their own French museum exhibit.",
    activities: [
      "Four Corners game: teleport to locations based on preferences for French foods, vacation destinations, and art",
      "Grab postcards and match them to regions on a map of France",
      "Draw by coloring the Mona Lisa",
      "Create labels and notes and spawn 3D assets to build a French museum exhibit"
    ],
    turnIn: "", teacherLink: "", image: "images/first-time-in-france.jpg", status: "",
    reviewNote: "Summary drafted from the activity list — confirm."
  },
  {
    name: "First Time in Egypt",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["History"],
    collection: "First Time In",
    blurb: "Learn VR basics on a scavenger hunt through Ancient Egypt.",
    summary: "A beginner-friendly introduction to VR tools set in Ancient Egypt. Students teleport, grab, draw, and build as they hunt for artifacts, write hieroglyphics, construct pyramids, and design their own museum exhibit.",
    activities: [
      "Teleport and grab in a scavenger hunt",
      "Draw Egyptian hieroglyphics on a papyrus scroll",
      "Spawn items from the tool table and create labels and notes for an Ancient Egyptian museum exhibit",
      "Spawn and manipulate granite blocks to construct pyramids and other structures"
    ],
    turnIn: "", teacherLink: "", image: "images/first-time-in-egypt.jpg", status: "",
    reviewNote: "Summary drafted from the activity list — confirm."
  },
  {
    name: "The Mayflower",
    grades: ["3-5", "6-8", "9-12"],
    subjects: ["History", "Holiday/Theme"],
    collection: "First Time In",
    blurb: "Learn VR basics aboard a replica of the Mayflower.",
    summary: "A beginner-friendly introduction to VR tools set at the landing of the Mayflower. Students explore a VR replica of the ship, practice teleporting, unpack and sort the Pilgrims' belongings, discuss what was most necessary, and use 3D assets to build a first settlement.",
    activities: [
      "Gallery walk with photos and facts about the Mayflower voyage",
      "Four Corners: practice teleporting around the Mayflower",
      "Unpack the Mayflower and sort items into categories",
      "Discuss which items would have been most necessary",
      "Use 3D assets to build a first settlement"
    ],
    turnIn: "",
    teacherLink: "", image: "images/mayflower.jpg", status: "",
    reviewNote: "New in this update. Summary drafted from activity notes — confirm. Holiday/Theme added for Thanksgiving."
  },
  {
    name: "The Outsiders",
    grades: ["6-8", "9-12"],
    subjects: ["English Language Arts"],
    collection: "First Time In",
    blurb: "Learn VR basics in 1960s Tulsa: Greasers vs. Socs.",
    summary: "A beginner-friendly introduction to VR tools set in 1960s Tulsa, Oklahoma, the world of The Outsiders. Students explore the setting, teleport and sort to compare Greasers and Socs, make inferences at the drive-in, and build their own hangout.",
    activities: [
      "Explore Tulsa, Oklahoma in the 1960s",
      "Teleport activity: Greaser vs. Soc",
      "Sort traits and items into categories: Soc, Greaser, or Both",
      "Drawing at the Drive-in: make inferences and compare pictures",
      "Build a hangout"
    ],
    turnIn: "",
    teacherLink: "", image: "images/the-outsiders.jpg", status: "",
    reviewNote: "New in this update. Summary drafted from activity notes — confirm."
  }

];

/*
  AI CHARACTERS available on the platform (from "Experiences for Catalog").
  Not shown on the site yet — saved here for the future Idea Builder.
*/
window.AI_CHARACTERS = [
  "Cleopatra", "Pablo Picasso", "Tutankhamun",
  "Gerardus Mercator (Age of Exploration innovator)", "Julius Caesar", "Marcus Aurelius",
  "Joan of Arc", "Queen Elizabeth I", "Alexander Hamilton", "James Madison",
  "George Washington", "Harriet Tubman", "Rosalita (Spanish conversation partner)",
  "William Shakespeare", "Author Holly Black", "Author Michael Rosen (sensory language tutor)",
  "Susan B. Anthony", "Author Rick Riordan", "Fraction Friend",
  "Frau Greta Wagner (German conversation partner)", "Monsieur Le Rocher (French conversation partner)"
];
