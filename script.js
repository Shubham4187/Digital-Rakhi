document.addEventListener("DOMContentLoaded", () => {
  // --- Get DOM Elements ---
  const nameEntryScreen = document.getElementById("nameEntryScreen");
  const sisterNameInput = document.getElementById("sisterNameInput");
  const proceedButton = document.getElementById("proceedButton");

  const mainExperienceScreen = document.getElementById("mainExperienceScreen");
  const sisterNameDisplay = document.getElementById("sisterNameDisplay");
  const tieButton = document.getElementById("tieButton");
  const backgroundMusic = document.getElementById("backgroundMusic");

  const rakhiScene = document.getElementById("rakhiScene");
  const giftSection = document.getElementById("giftSection");
  const giftImage = document.getElementById("giftImage");

  const barfiContainer = document.getElementById("barfiContainer");
  const confettiContainer = document.getElementById("confettiContainer");

  // --- Event Listener for Proceeding from Name Entry ---
  proceedButton.addEventListener("click", () => {
    let sisterName = sisterNameInput.value.trim();

    if (sisterName === "") {
      sisterName = "Dear Sister";
    }

    sisterNameDisplay.textContent = sisterName;

    nameEntryScreen.classList.add("hidden");
    mainExperienceScreen.classList.remove("hidden");

    backgroundMusic.play().catch((e) => console.error("Audio play failed:", e));
  });

  // --- Event Listener for Tying the Rakhi ---
  tieButton.addEventListener("click", handleTieRakhi);

  function handleTieRakhi() {
    tieButton.disabled = true;
    tieButton.textContent = "💖 Tied! 💖";

    rakhiScene.classList.add("tied");

    // --- REVISED: Gift Reveal Sequence ---
    // 1. After rakhi tying animation, switch to the gift scene
    setTimeout(() => {
      rakhiScene.style.opacity = "0";
      setTimeout(() => {
        // Hide rakhi scene and show the gift card section
        rakhiScene.style.display = "none";
        giftSection.classList.remove("hidden");

        // Reveal the gift image and start other animations
        giftImage.classList.add("reveal");
        createFloatingElements(20, createBarfi);
        createFloatingElements(150, createConfetti);
      }, 500); // Wait for fade out to complete
    }, 2000);

    // 2. Clean up the DOM after animations finish
    setTimeout(cleanupElements, 8000);
  }

  // --- Helper Functions ---
  function createFloatingElements(count, elementFactory) {
    for (let i = 0; i < count; i++) elementFactory();
  }

  function createBarfi() {
    const barfi = document.createElement("div");
    barfi.className = "barfi";
    barfi.style.left = `${Math.random() * 100}%`;
    barfi.style.animationDuration = `${4 + Math.random() * 4}s`;
    barfi.style.animationDelay = `${Math.random() * 2}s`;
    barfiContainer.appendChild(barfi);
  }

  const confettiColors = [
    "#FFD700",
    "#FF4500",
    "#DC143C",
    "#FFFFFF",
    "#f9a8d4",
  ];
  function createConfetti() {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.backgroundColor =
      confettiColors[Math.floor(Math.random() * confettiColors.length)];
    confetti.style.animationDuration = `${3 + Math.random() * 3}s`;
    confetti.style.animationDelay = `${Math.random() * 4}s`;
    confetti.style.width = `${5 + Math.random() * 5}px`;
    confetti.style.height = `${10 + Math.random() * 10}px`;
    confettiContainer.appendChild(confetti);
  }

  function cleanupElements() {
    barfiContainer.innerHTML = "";
    confettiContainer.innerHTML = "";
    console.log("Cleaned up floating elements.");
  }
});
