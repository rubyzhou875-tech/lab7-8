// AI use: ChatGPT drafted the JavaScript and espresso colour styling using the lab instructions.

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Toggle the welcome note and its accessible button state.
noteBtn.addEventListener("click", function () {
  const hidden = note.classList.toggle("d-none");
  noteBtn.textContent = hidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!hidden));
});

const themeBtn = document.querySelector("#themeBtn");

// Switch between light and dark themes.
themeBtn.addEventListener("click", function () {
  const dark = document.documentElement.getAttribute("data-bs-theme") !== "dark";
  document.documentElement.setAttribute("data-bs-theme", dark ? "dark" : "light");
  themeBtn.textContent = dark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(dark));
});

const tourList = document.querySelector("#tourList");
const count = document.querySelector("#count");
const savedCount = document.querySelector("#savedCount");

// Return the required price label.
function priceLabel(price) {
  if (price === 0) return "Free";
  if (price < 5) return "Under $5";
  return "$" + price;
}

// Create one responsive menu card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <div class="card-body">
          <h2 class="card-title">${item.title}</h2>
          <p class="card-category">${item.category}</p>
          <p class="card-price">${priceLabel(item.price)}</p>
          <button type="button" class="btn-subtle theme-secondary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </article>
    </div>`;
}

tourList.innerHTML = items.map(cardHTML).join("");
count.textContent = `${items.length} items`;

// Handle all Save buttons using one delegated listener.
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");
  if (!button) return;
  const saved = button.classList.toggle("is-saved");
  button.textContent = saved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(saved));
  savedCount.textContent = tourList.querySelectorAll(".save-btn.is-saved").length;
});
