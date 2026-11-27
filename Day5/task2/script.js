const cards = document.querySelectorAll(".member-card");

cards.forEach(function (card) {
  // Search only inside THIS card
  const badge = card.querySelector(".member-status");
  const roleText = card.querySelector(".member-role");
  const statusSelect = card.querySelector(".status-select");
  const roleButton = card.querySelector(".role-btn");

  // Status dropdown: swap the badge's class and text
  statusSelect.addEventListener("change", function (event) {
    const newStatus = event.target.value; // "active", "away" or "offline"
    updateBadge(badge, newStatus);
  });

  // Promote button: update the role text
  roleButton.addEventListener("click", function () {
    promoteRole(roleText, roleButton);
  });
});

function updateBadge(badge, status) {
  // Rebuild the class list so the OLD status class is gone
  badge.className = "member-status status-" + status;
  // Capitalise: "away" -> "Away"
  badge.textContent = status.charAt(0).toUpperCase() + status.slice(1);
}

function promoteRole(roleText, roleButton) {
  roleText.textContent = "Senior " + roleText.textContent;
  roleButton.textContent = "Promoted";
  roleButton.disabled = true; // your CSS already styles this
}