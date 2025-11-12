const symbols = ["🍒", "🍋", "🍉", "⭐", "🍇", "🔔"];
const spinButton = document.getElementById("spin");
const result = document.getElementById("result");

spinButton.addEventListener("click", () => {
  const slot1 = symbols[Math.floor(Math.random() * symbols.length)];
  const slot2 = symbols[Math.floor(Math.random() * symbols.length)];
  const slot3 = symbols[Math.floor(Math.random() * symbols.length)];

  document.getElementById("slot1").textContent = slot1;
  document.getElementById("slot2").textContent = slot2;
  document.getElementById("slot3").textContent = slot3;

  if (slot1 === slot2 && slot2 === slot3) {
    result.textContent = "🎉 JACKPOT! You win! 🎉";
  } else {
    result.textContent = "Try again!";
  }
});
