// main.js

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("enquiryForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop default form submission

    // Simple validation check
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const type = document.getElementById("type").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !type || !message) {
      alert("❌ Invalid submission. Please fill in all required fields.");
      return;
    }

    // If everything is valid
    alert("✅ Your enquiry was submitted successfully! Thank you for contacting Pet Sanctuary.");
    
    // Optionally clear the form
    form.reset();
  });
});



document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent default form submission

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Basic validation
    if (!name || !email || !message) {
      alert("❌ Submission unsuccessful. Please fill in all required fields.");
      return;
    }

    // Email format check
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
    if (!email.match(emailPattern)) {
      alert("❌ Submission unsuccessful. Invalid email format.");
      return;
    }

    // Simulate email compilation
    const compiledEmail = `
To: info@petsanctuary.org
From: ${email}
Subject: Message from ${name}

${message}
    `.trim();

    console.log("Compiled Email:\n" + compiledEmail); // For dev testing

    // Success alert
    alert("✅ Your message was sent successfully! Thank you for contacting Pet Sanctuary.");
    form.reset(); // Clear form
  });
});

function searchService() {
  const input = document.getElementById("serviceSearch").value.toLowerCase().trim();
  const cards = document.querySelectorAll(".service-card");
  let found = false;

  cards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    if (title.includes(input)) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.style.border = "2px solid green"; // highlight
      alert("✅ Service found!");
      found = true;
    } else {
      card.style.border = "none"; // remove highlight if previously added
    }
  });

  if (!found) {
    alert("❌ Service not found. Please try another keyword.");
  }
}


document.addEventListener("DOMContentLoaded", function () {
  const petCards = document.querySelectorAll(".pet-card");
  const petTypeField = document.getElementById("petType");
  const petNameField = document.getElementById("petName");

  petCards.forEach(card => {
    card.addEventListener("click", function () {
      const petName = card.querySelector("h3").textContent.trim();
      const petType = card.getAttribute("data-type");

      // Autofill form fields
      petTypeField.value = petType;
      petNameField.value = petName;

      // Alert confirmation
      alert(`✅ You selected ${petName} the ${petType}!`);
    });
  });
});
