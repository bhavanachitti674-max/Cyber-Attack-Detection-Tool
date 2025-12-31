var actions = 0;

function recordAction() {
  actions++;
  document.getElementById("count").innerText = "Actions: " + actions;

  if (actions > 5) {
    document.getElementById("status").innerText =
      "Warning: Unusual Activity Detected";
    document.getElementById("tip").innerText =
      "Avoid repeated actions quickly. This may indicate risk.";
  }
}
