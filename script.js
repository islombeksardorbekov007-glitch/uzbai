const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const sendBtn = document.getElementById("sendBtn");

let chatHistory = [];

async function sendMessage() {
const text = input.value.trim();

if (!text) return;

welcome.style.display = "none";

addMessage(text, "user-message");

input.value = "";
input.disabled = true;
sendBtn.disabled = true;

const loading = addMessage("UZBAI is thinking...", "ai-message");

try {
    const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: text,
            history: chatHistory
        })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.error || "Server error: " + response.status);
    }

    const reply = data.reply || "No response received.";
    loading.textContent = reply;

    chatHistory.push({ role: "user", text });
    chatHistory.push({ role: "model", text: reply });

} catch (error) {
    loading.textContent =
        error.message || "Connection error. Check your AI server and try again.";

    console.error(error);

} finally {
    input.disabled = false;
    sendBtn.disabled = false;
    input.focus();
}
}

function addMessage(text, className) {
const message = document.createElement("div");

message.className = "message " + className;
message.textContent = text;

messages.appendChild(message);

messages.parentElement.scrollTop =
    messages.parentElement.scrollHeight;

return message;
}

function quickMessage(text) {
input.value = text;
sendMessage();
}

function newChat() {
chatHistory = [];
messages.innerHTML = "";
welcome.style.display = "block";
input.value = "";
input.focus();
}

input.addEventListener("keydown", function(event) {
if (event.key === "Enter" && !event.shiftKey) {
event.preventDefault();
sendMessage();
}
});