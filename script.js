function searchResources() {
  const input = document.getElementById("searchInput").value.toLowerCase().trim();
  const pages = {
    "food": "food.html",
    "food assistance": "food.html",
    "family": "family.html",
    "family services": "family.html",
    "tutoring": "tutoring.html",
    "tutoring programs": "tutoring.html",
    "learning": "learning.html",
    "learning resources": "learning.html",
    "contact": "contact.html"
  };

  if (pages[input]) {
    window.location.href = pages[input];
  } else {
    document.getElementById("searchMessage").textContent =
      "No matching resource found. Try another search.";
  }
}
