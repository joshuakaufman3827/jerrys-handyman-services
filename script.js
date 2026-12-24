// Send the contact form without reloading the page
const form = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const sendButton = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stop the browser from reloading the page
  sendButton.disabled = true; // prevent double clicks
  formStatus.textContent = "Sending...";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString(),
    });
    if (!response.ok) throw new Error("Form was not accepted");

    formStatus.textContent = "Thanks! Your message was sent.";
    form.reset();
  } catch (error) {
    formStatus.textContent = "Sorry, that didn't send. Please call (530) 852-2838.";
  }

  sendButton.disabled = false;
});
