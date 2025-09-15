

'use strict';

const rateButtons = document.querySelectorAll(".rates");
const submit = document.querySelector(".submit");
const message1 = document.querySelector(".message");
const message2 = document.querySelector(".message2");

let selectedRate = null;

if (rateButtons.length > 0) {
  rateButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {
      rateButtons.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      selectedRate = this.textContent;
    });
  });

  submit.addEventListener("click", function(e) {
    if (!selectedRate) {
      alert("Please select a rating before submitting!");
      return;
    }

    localStorage.setItem("rating", selectedRate);
  });
}

if (message1 && message2) {
  const rating = localStorage.getItem("rating");

  if (!rating) {
    message1.textContent = "You selected none out of 5";
    message2.textContent = "Please give me your Rating. I really appreciate your rating it helps my to check how good I am.";
  } else if (rating === "1") {
    message1.textContent = "You selected 1 out of 5";
    message2.textContent = "This shows I'm not doing well, a lot to improve on. I really appreciate your rating it helps my to check how good I am.";
  } else if (rating === "2") {
    message1.textContent = "You selected 2 out of 5";
    message2.textContent = "This shows I'm trying, but still have much to improve. I really appreciate your rating it helps my to check how good I am.";
  } else if (rating === "3") {
    message1.textContent = "You selected 3 out of 5";
    message2.textContent = "This shows I'm doing well, but I can do better. I really appreciate your rating it helps my to check how good I am.";
  } else if (rating === "4") {
    message1.textContent = "You selected 4 out of 5";
    message2.textContent = "This shows I'm much better now, and should keep on learning. I really appreciate your rating it helps my to check how good I am.";
  } else {
    message1.textContent = "You selected 5 out of 5";
    message2.textContent = "This shows I'm the best, and needs to keep it up. I really appreciate your rating it helps my to check how good I am.";
  }
}
