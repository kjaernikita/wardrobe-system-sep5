const form = document.querySelector("#addwardrobe-form");
const submitButton = form.querySelector('button[type="submit"]');

const statusMessage = document.createElement("p");
statusMessage.setAttribute("role", "status");
form.append(statusMessage);

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const item = {
    name: formData.get("name").trim(),
    category: formData.get("category"),
    colour: formData.get("colour").trim(),
  };

  if (!item.name || !item.category || !item.colour) {
    statusMessage.textContent = "Please fill in all fields.";
    return;
  }

  submitButton.disabled = true;
  statusMessage.textContent = "Saving item…";

  try {
    const response = await fetch("http://127.0.0.1:3000/api/clothing-items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });

    if (response.status !== 201) {
      statusMessage.textContent = "The item could not be saved.";
      return;
    }

    window.location.href = "wardrobe.html";
  } catch {
    statusMessage.textContent = "Could not connect to the Wardrobe API.";
  } finally {
    submitButton.disabled = false;
  }
});
