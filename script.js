
const API_URL = "YOUR_CLOUDFLARE_WORKER_URL";

const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

let conversation = [];
let isThinking = false;

function addMessage(text, type) {
    const message = document.createElement("div");
    message.className = "message " + type;
    message.textContent = text;

    messages.appendChild(message);

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });

    return message;
}

function useSuggestion(text) {
    input.value = text;
    sendMessage();
}

async function sendMessage() {
    const text = input.value.trim();

    if (!text || isThinking) return;

    if (!API_URL.startsWith("https://")) {
        addMessage(
            "JapkoAI is not connected yet. The AI backend needs to be configured.",
            "ai"
        );
        return;
    }

    welcome.style.display = "none";

    addMessage(text, "user");

    conversation.push({
        role: "user",
        content: text
    });

    input.value = "";
    input.style.height = "auto";

    isThinking = true;
    sendButton.disabled = true;

    const loading = addMessage("Thinking...", "ai");

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: conversation
            })
        });

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        const data = await response.json();

        if (!data.reply || typeof data.reply !== "string") {
            throw new Error("Invalid AI response");
        }

        loading.remove();

        conversation.push({
            role: "assistant",
            content: data.reply
        });

        addMessage(data.reply, "ai");

    } catch (error) {
        loading.textContent =
            "Connection error. Please check the AI server and try again.";

        console.error("JapkoAI error:", error);

    } finally {
        isThinking = false;
        sendButton.disabled = false;
        input.focus();
    }
}

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

input.addEventListener("input", function() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
});
