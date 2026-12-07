// PART A: warm-up page.
const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const name = "Xinyi Zhou";
const city = "Toronto";
let visits = 0;
visits++;
show(`${name} lives in ${city}. Visits: ${visits}`);

// Task 2: Function and if
// Return the ticket category for an age.
function ticketLabel(age) {
  if (age < 12) return "Child";
  if (age < 65) return "Adult";
  return "Senior";
}
show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));

// Task 3: Array of places
const places = ["Toronto", "Mississauga", "Vancouver", "Montreal", "Ottawa"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: Array of objects
const practiceItems = [
  { title: "Espresso", category: "Drinks", price: 3 },
  { title: "Croissant", category: "Snacks", price: 4 },
  { title: "Sandwich", category: "Meals", price: 8 },
  { title: "Water", category: "Drinks", price: 0 }
];
for (const item of practiceItems) {
  show(`${item.title} - ${item.category} - $${item.price}`);
}

// Task 5: Function with a loop
// Add all item prices and return the total.
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}
show(`Total: $${totalPrice(practiceItems)}`);
