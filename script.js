// TODO: define a separate renderer that clears rows and uses safe DOM creation/textContent.

// TODO: create your own three-object fictional workshop collection.
const workshops = [
  {
    title: "Explore Chinese Currency",
    topic: "China",
    minutes: 10
  },
  {
    title: "Discover Currency Around the World",
    topic: "Global currencies",
    minutes: 15
  },
  {
    title: "Learn About Japanese Currency",
    topic: "Japan",
    minutes: 12
  }
];

// Select the HTML elements
const searchForm = document.querySelector("#workshop-search-form");
const searchInput = document.querySelector("#workshop-search");
const workshopList = document.querySelector("#workshop-list");
const workshopStatus = document.querySelector("#workshop-status");

// TODO: define a reusable function returning a NEW array of normalized title matches.
// TODO: use for...of and push; preserve the original data; blank means all.
function findWorkshops(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const results = [];

  for (const workshop of items) {
    if (workshop.title.toLowerCase().includes(normalizedQuery)) {
      results.push(workshop);
    }
  }

  return results;
}

// TODO: define a separate renderer that clears rows and uses safe DOM creation/textContent.
function renderWorkshops(items) {
  workshopList.replaceChildren();

  for (const workshop of items) {
    const listItem = document.createElement("li");

    listItem.textContent =
      "Title: " + workshop.title +
      " | Topic: " + workshop.topic +
      " | Duration: " + workshop.minutes + " minutes";

    workshopList.append(listItem);
  }

  // TODO: update accurate polite status/no-match feedback; keep keyboard focus usable.
  if (items.length === 0) {
    workshopStatus.textContent =
      "No matching workshops found. Try another search.";
  } else {
    workshopStatus.textContent =
      items.length + (items.length === 1
        ? " workshop found."
        : " workshops found.");
  }
}

// TODO: render all initially and connect the form submit event without reloading.
searchForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const query = searchInput.value;
  const results = findWorkshops(workshops, query);

  renderWorkshops(results);
});

// Display all workshops when the page loads
renderWorkshops(workshops);
