function checkPassword() {
  const password = document.getElementById("password").value;
  const resultEl = document.getElementById("result");
  const tipsEl = document.getElementById("tips");

  let score = 0;
  const tips = [];

  if (password.length >= 8) {
    score++;
  } else {
    tips.push("Use at least 8 characters.");
  }

  if (/[a-z]/.test(password)) {
    score++;
  } else {
    tips.push("Add lowercase letters.");
  }

  if (/[A-Z]/.test(password)) {
    score++;
  } else {
    tips.push("Add uppercase letters.");
  }

  if (/[0-9]/.test(password)) {
    score++;
  } else {
    tips.push("Add numbers.");
  }

  if (/[!@#$%^&*()\-_=+\[\]{};:,.<>?/]/.test(password)) {
    score++;
  } else {
    tips.push("Add special characters.");
  }

  let strength = "Weak";
  if (score >= 5) {
    strength = "Strong";
  } else if (score >= 3) {
    strength = "Medium";
  }

  resultEl.textContent = "Strength: " + strength;

  tipsEl.innerHTML = "";
  for (let i = 0; i < tips.length; i++) {
    const li = document.createElement("li");
    li.textContent = tips[i];
    tipsEl.appendChild(li);
  }
}