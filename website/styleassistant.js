const form = document.querySelector("#chat-form");
const input = document.querySelector("#user-input");
const messages = document.querySelector("#chat-messages");
const sendButton = form.querySelector("button[type='submit']");

function addMessage(text, className) {
    const message = document.createElement("div");
    message.classList.add(className);
    message.textContent = text;
    messages.append(message);
    return message;
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const question = input.value.trim();
    if (!question || sendButton.disabled) {
        return;
    }

    addMessage(question, "user-message");
    input.value = "";
    sendButton.disabled = true;

    const reply = addMessage("Finding an outfit…", "assistant-message");

    try {
        const response = await fetch("/api/outfit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const result = await response.json();
        reply.textContent = result.answer;
    } catch {
        reply.textContent = "I couldn't get an outfit suggestion. Please try again.";
    } finally {
        sendButton.disabled = false;
        input.focus();
    }
});