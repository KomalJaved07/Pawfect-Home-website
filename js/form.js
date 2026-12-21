document.getElementById("adoptionForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value;
  const agree = document.getElementById("agree").checked;
  const message = document.getElementById("message");

  if (name === "") {
    message.style.color = "red";
    message.textContent = "Please enter your full name.";
    return;
  }

  if (age < 18) {
    message.style.color = "red";
    message.textContent = "You must be 18 or older to adopt.";
    return;
  }

  if (!agree) {
    message.style.color = "red";
    message.textContent = "Please agree to home visit and follow-up checks.";
    return;
  }

  message.style.color = "green";
  message.textContent = "Thank you, " + name + "! Your application has been submitted. We will contact you soon. 🐾";
  this.reset();
  setTimeout(function() {
  window.location.href = "../pets.html";
}, 2000);
});