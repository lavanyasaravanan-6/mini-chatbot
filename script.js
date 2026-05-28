const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const userMsg = input.value.trim();
    if (!userMsg) return;

    addMessage(userMsg, "user");

    setTimeout(() => {
        const botReply = getBotReply(userMsg);
        addMessage(botReply, "bot");
    }, 500);

    input.value = "";
});

/* Add message */
function addMessage(msg, type) {
    const li = document.createElement("li");
    li.textContent = msg;
    li.classList.add(type);
    messages.appendChild(li);

    // Auto scroll
    messages.scrollTop = messages.scrollHeight;
}

/* Bot logic */
function getBotReply(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("cancel my appointment")) return "appointment id?";
    if (msg.includes("id is 1234")) return "appointment cancelled";

    return "I don't understand 🤔";
}