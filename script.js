let draggedItem = null;

// DRAG START
document.querySelectorAll(".draggable").forEach(item => {
  item.addEventListener("dragstart", e => {
    draggedItem = item;
    e.dataTransfer.setData("text/plain", ""); // Required for some iframe browsers
  });
});

// DROP TARGETS
document.querySelectorAll(".drop-zone, .zone, .drag-bank").forEach(zone => {

  zone.addEventListener("dragover", e => {
    e.preventDefault();
  });

  zone.addEventListener("drop", e => {
    e.preventDefault();

    if (!draggedItem) return;

    const isOrderZone = zone.id === "levelOrder";
    const isBank = zone.id === "levelBank";
    const isTrophicZone = zone.classList.contains("zone");
    const isOrganism = draggedItem.dataset.answer !== undefined;

    // RULES
    // Activity 1 items → order zone or bank only
    if (!isOrganism && !isOrderZone && !isBank) return;

    // Activity 2 organisms → trophic zones only
    if (isOrganism && !isTrophicZone) return;

    // One organism per trophic zone
    if (isTrophicZone && zone.querySelector(".draggable")) return;

    zone.appendChild(draggedItem);
    draggedItem = null;
  });
});

// ACTIVITY 1 CHECK + RESET
function checkOrder() {
  const correctOrder = [
    "Producer",
    "Primary Consumer",
    "Secondary Consumer",
    "Tertiary Consumer"
  ];

  const dropZone = document.getElementById("levelOrder");
  const bank = document.getElementById("levelBank");
  const dropped = dropZone.querySelectorAll(".draggable");
  const feedback = document.getElementById("orderFeedback");

  const studentOrder = Array.from(dropped).map(item => item.innerText.trim());

  if (studentOrder.length !== 4) {
    feedback.innerText = "Place all four trophic levels in the drop zone first.";
    return;
  }

  if (JSON.stringify(studentOrder) === JSON.stringify(correctOrder)) {
    feedback.innerText = "✅ Correct! Energy flows up the food chain.";
  } else {
    feedback.innerText = "❌ Not quite. Try again!";

    // RESET
    dropped.forEach(item => bank.appendChild(item));
  }
}

// ACTIVITY 2 CHECK
function checkOrganisms() {
  let correct = true;

  document.querySelectorAll(".zone").forEach(zone => {
    const expected = zone.dataset.zone;
    const placed = zone.querySelector(".draggable");

    if (!placed || placed.dataset.answer !== expected) {
      correct = false;
    }
  });

  const feedback = document.getElementById("organismFeedback");

  if (correct) {
    feedback.innerText = "✅ Great job! All organisms are in the correct trophic level.";
  } else {
    feedback.innerText = "❌ Some organisms are in the wrong place. Try again!";
  }
}

// EXPOSE FUNCTIONS FOR INLINE BUTTONS (important for Canva)
window.checkOrder = checkOrder;
window.checkOrganisms = checkOrganisms;

