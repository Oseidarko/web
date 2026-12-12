// 1. Greeting based on the time of day
const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.textContent = "Good morning!";
  } else if (hour < 18) {
    greeting.textContent = "Good afternoon!";
  } else {
    greeting.textContent = "Good evening!";
  }
}

// 2. Dark mode button
const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      themeButton.textContent = "Switch to light mode";
    } else {
      themeButton.textContent = "Switch to dark mode";
    }
  });
}

// 3. Contact form check
const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (form && formMessage) {
  form.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const text = document.getElementById("message").value.trim();

    if (text.length < 10) {
      formMessage.textContent = "Please write at least 10 characters in your message.";
      formMessage.style.color = "red";
    } else {
      formMessage.textContent = "Thanks, " + name + "! Your message was sent.";
      formMessage.style.color = "green";
      form.reset();
    }
  });
}