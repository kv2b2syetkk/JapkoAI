
const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

let conversation = [];

const knowledge = [
  {
    keywords: ["hello", "hi", "hej", "siema", "witaj"],
    answers: [
      "Hey! I'm JapkoAI, your Geometry Dash assistant! 🍎",
      "Hello! Ready to talk about Geometry Dash?",
      "Siemka! Co dzisiaj budujemy?"
    ]
  },
  {
    keywords: ["deco", "decoration", "dekoracja"],
    answers: [
      "Try combining glow, outlines and different block structures. Remember to keep your decoration consistent!",
      "For a good art style, choose a limited color palette and repeat visual elements throughout the level.",
      "Try experimenting with gradients, glow and atmospheric backgrounds!"
    ]
  },
  {
    keywords: ["gameplay", "gp"],
    answers: [
      "Good gameplay should feel consistent and readable. Avoid unnecessary difficulty spikes!",
      "Try combining different gamemodes to make your gameplay more interesting.",
      "Sync your gameplay with the music. Strong beats are perfect for transitions!"
    ]
  },
  {
    keywords: ["demon", "difficulty", "trudność"],
    answers: [
      "Geometry Dash has several Demon difficulties: Easy, Medium, Hard, Insane and Extreme.",
      "Difficulty depends on multiple factors, including timings, consistency and precision.",
      "Remember that a level's difficulty should be tested by actual players!"
    ]
  },
  {
    keywords: ["trigger", "triggers"],
    answers: [
      "Triggers are essential for creating dynamic levels. Try experimenting with Move, Pulse, Alpha and Toggle triggers.",
      "Use Pulse triggers to synchronize colors with the music.",
      "Move triggers can create interesting moving structures and animations."
    ]
  },
  {
    keywords: ["music", "song"],
    answers: [
      "Music synchronization is extremely important in Geometry Dash. Try building important gameplay moments around strong beats.",
      "Choose music that matches the atmosphere and speed of your level.",
      "Try using quieter sections for transitions and stronger beats for visual effects."
    ]
  },
  {
    keywords: ["idea", "ideas", "pomysł", "pomysły"],
    answers: [
      "Level idea: create a futuristic city with red neon lights and dark industrial structures.",
      "Level idea: an abandoned space station slowly coming back to life.",
      "Level idea: a level divided into four seasons, each with a unique art style.",
      "Level idea: a mysterious underground laboratory with glowing machinery."
    ]
  },
  {
    keywords: ["wave"],
    answers: [
      "Wave gameplay works best when the corridors are readable and transitions feel natural.",
      "Try alternating between tight and open wave sections to create variety."
    ]
  },
  {
    keywords: ["clubstep", "monster"],
    answers: [
      "Clubstep Monsters can be used as decoration, obstacles or part of the level's atmosphere!",
      "Try creating your own monster design using simple shapes, glow and contrasting colors."
    ]
  },
  {
    keywords: ["japkoteam"],
    answers: [
      "JapkoTeam is the Geometry Dash building team behind JapkoAI! 🍎",
      "JapkoTeam represent! Keep building!"
    ]
  }
];

function getRandom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getAnswer(text) {
  const lower = text.toLowerCase();

  for (const item of knowledge) {
    if (item.keywords.some(word => lower.includes(word))) {
      return getRandom(item.answers);
    }
  }

  if (lower.includes("who are you") || lower.includes("kim jesteś")) {
    return "I'm JapkoAI, a Geometry Dash assistant created by JapkoTeam! 🍎";
  }

  if (lower.includes("help") || lower.includes("pomoc")) {
    return "I can help with decoration, gameplay, triggers, music, demons and level ideas. Ask me something!";
  }

  if (lower.includes("rate") || lower.includes("rating")) {
    return "Level ratings depend on quality, originality, decoration and gameplay. Focus on making something polished!";
  }

  return "I don't have an answer for that yet! Try asking me about Geometry Dash decoration, gameplay, triggers, demons or music. 🍎";
}

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;

  messages.appendChild(message);

  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: "smooth"
  });
}

function useSuggestion(text) {
  input.value = text;
  sendMessage();
}

function sendMessage() {
  const text = input.value.trim();

  if (!text) return;

  welcome.style.display = "none";

  addMessage(text, "user");

  conversation.push({
    user: text
  });

  input.value = "";
  input.style.height = "auto";

  sendButton.disabled = true;

  setTimeout(() => {
    const answer = getAnswer(text);

    addMessage(answer, "ai");

    sendButton.disabled = false;
    input.focus();
  }, 500);
}

input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height =
    Math.min(input.scrollHeight, 120) + "px";
});
