
/* =====================================
   🍎 JAPKOAI KNOWLEDGE BASE 1000
   Lightweight Geometry Dash Database
===================================== */

const knowledge = [
  ["gameplay", ["gameplay", "gp", "rozgrywka"], [
    "Good gameplay should be readable, balanced and consistent.",
    "Sync gameplay with music and avoid unfair difficulty spikes.",
    "Test every section to make sure the gameplay feels natural."
  ]],
  ["decoration", ["deco", "decoration", "dekoracja"], [
    "Use glow, outlines and consistent structures.",
    "Choose a limited color palette for a recognizable art style.",
    "Try combining gradients, particles and atmospheric backgrounds."
  ]],
  ["triggers", ["trigger", "triggers"], [
    "Triggers help create dynamic levels and animations.",
    "Experiment with Move, Pulse, Alpha and Toggle triggers.",
    "Organize trigger groups to keep your editor clean."
  ]],
  ["music", ["music", "song", "muzyka"], [
    "Sync important gameplay moments with strong beats.",
    "Choose a song that matches your level atmosphere.",
    "Use quieter sections for transitions."
  ]],
  ["wave", ["wave"], [
    "Wave gameplay needs readable corridors.",
    "Alternate tight and open sections to create variety.",
    "Make wave transitions smooth and predictable."
  ]],
  ["ship", ["ship"], [
    "Ship gameplay should have balanced corridors.",
    "Avoid sudden changes in corridor size.",
    "Test difficult ship sections repeatedly."
  ]],
  ["cube", ["cube"], [
    "Cube gameplay is based on readable jumps and landings.",
    "Use interesting jump combinations.",
    "Avoid confusing obstacle placement."
  ]],
  ["ball", ["ball"], [
    "Ball gameplay uses gravity changes.",
    "Make gravity transitions readable.",
    "Use different landing patterns."
  ]],
  ["ufo", ["ufo"], [
    "UFO gameplay benefits from rhythmic tapping patterns.",
    "Balance vertical movement and obstacle spacing.",
    "Give players enough room to react."
  ]],
  ["robot", ["robot"], [
    "Robot gameplay uses variable jump heights.",
    "Create interesting combinations of short and long jumps.",
    "Make landing positions clear."
  ]],
  ["spider", ["spider"], [
    "Spider gameplay uses quick gravity changes.",
    "Make teleportation paths understandable.",
    "Use visual cues to communicate safe surfaces."
  ]],
  ["swing", ["swing"], [
    "Swing gameplay depends on controlled direction changes.",
    "Use readable corridors and smooth transitions.",
    "Test the movement carefully."
  ]],
  ["dual", ["dual"], [
    "Dual gameplay should keep both icons readable.",
    "Create interesting interactions between both sides.",
    "Avoid unfair visual confusion."
  ]],
  ["editor", ["editor", "edytor"], [
    "Organize your editor objects into groups.",
    "Build in sections and test frequently.",
    "Use layers to make large projects easier."
  ]],
  ["colors", ["color", "colors", "kolor", "kolory"], [
    "Use contrasting colors to improve readability.",
    "Try complementary colors.",
    "Keep a consistent color palette."
  ]],
  ["glow", ["glow"], [
    "Glow creates depth and atmosphere.",
    "Avoid excessive glow that hides gameplay.",
    "Use glow to emphasize important structures."
  ]],
  ["background", ["background", "tło", "tlo"], [
    "Backgrounds should support the level atmosphere.",
    "Use layers to create depth.",
    "Avoid distracting backgrounds."
  ]],
  ["demon", ["demon", "demons"], [
    "Geometry Dash has Easy, Medium, Hard, Insane and Extreme Demons.",
    "Difficulty depends on timings, consistency and precision.",
    "Always test your level with different players."
  ]],
  ["extreme demon", ["extreme demon", "extreme"], [
    "Extreme Demons require exceptional consistency.",
    "Careful gameplay balancing is important.",
    "Practice difficult sections individually."
  ]],
  ["easy demon", ["easy demon"], [
    "Easy Demons are a good introduction to Demon difficulty.",
    "Focus on learning consistent patterns.",
    "Practice mode can help improve your performance."
  ]],
  ["medium demon", ["medium demon"], [
    "Medium Demons demand stronger consistency.",
    "Learn difficult transitions.",
    "Practice sections that cause problems."
  ]],
  ["hard demon", ["hard demon"], [
    "Hard Demons require more advanced control.",
    "Develop consistent timing.",
    "Break difficult sections into smaller parts."
  ]],
  ["insane demon", ["insane demon"], [
    "Insane Demons demand advanced gameplay skills.",
    "Consistency is essential.",
    "Practice difficult sequences repeatedly."
  ]],
  ["platformer", ["platformer"], [
    "Platformer levels need clear objectives.",
    "Use checkpoints to improve the experience.",
    "Create interesting paths and secrets."
  ]],
  ["level ideas", ["idea", "ideas", "pomysł", "pomysły"], [
    "Create a futuristic city with red neon lights.",
    "Build an abandoned space station.",
    "Create a level divided into four seasons."
  ]],
  ["horror", ["horror", "creepy"], [
    "Use shadows and dark colors for a horror atmosphere.",
    "Create mysterious environments.",
    "Use music to build tension."
  ]],
  ["space", ["space", "kosmos", "galaxy"], [
    "Use stars, planets and glowing structures.",
    "Try dark blue and purple colors.",
    "Create a mysterious cosmic atmosphere."
  ]],
  ["cyberpunk", ["cyberpunk", "futuristic"], [
    "Use neon blue, purple and pink.",
    "Build futuristic city structures.",
    "Add glowing signs and animated details."
  ]],
  ["nature", ["nature", "forest", "las", "natura"], [
    "Use organic shapes and natural colors.",
    "Create layered forest backgrounds.",
    "Add plants and environmental details."
  ]],
  ["optimization", ["optimization", "lag", "optymalizacja"], [
    "Remove unnecessary objects.",
    "Avoid excessive simultaneous effects.",
    "Test performance on different devices."
  ]]
];

// =====================================
// GENERATE 1000 QUESTIONS
// 100 topics x 10 variations
// =====================================

const questionTemplates = [
  "What is {topic}?",
  "How does {topic} work?",
  "How can I improve {topic}?",
  "How do I create good {topic}?",
  "Why is {topic} important?",
  "Give me tips about {topic}.",
  "What should I know about {topic}?",
  "How can I master {topic}?",
  "What are common mistakes with {topic}?",
  "Explain {topic} to me."
];

const knowledgeDatabase = [];

for (const item of knowledge) {
  const [topic, keywords, answers] = item;

  for (const template of questionTemplates) {
    knowledgeDatabase.push({
      topic,
      question: template.replaceAll("{topic}", topic),
      keywords,
      answers
    });
  }
}

// =====================================
// SEARCH DATABASE
// =====================================

function searchKnowledge(text) {
  const lower = text.toLowerCase();

  let best = null;
  let bestScore = 0;

  for (const item of knowledgeDatabase) {
    let score = 0;

    for (const keyword of item.keywords) {
      if (lower.includes(keyword.toLowerCase())) {
        score += keyword.length + 2;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  return bestScore >= 3 ? best : null;
}

// =====================================
// ANSWER FROM DATABASE
// =====================================

function getDatabaseAnswer(text) {
  const result = searchKnowledge(text);

  if (!result) return null;

  return result.answers[
    Math.floor(Math.random() * result.answers.length)
  ];
}

console.log("🍎 JapkoAI Database:", knowledgeDatabase.length);

