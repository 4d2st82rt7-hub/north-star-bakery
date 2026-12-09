"use strict";

const STORAGE_KEY = "north-star-bakery-preorder-items";
const products = [
  { id: "country-sourdough", name: "Country sourdough", section: "breads" },
  { id: "butter-croissant", name: "Butter croissant", section: "pastries" },
  { id: "celebration-cake", name: "Celebration cake", section: "cakes" },
];

const panel = document.querySelector("#preorder-list");
const savedItems = document.querySelector("#saved-items");
const status = document.querySelector("#preorder-status");
const buttons = new Map();
const savedIds = loadSavedIds();

function loadSavedIds() {
  try {
    const storedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");

    if (Array.isArray(storedIds)) {
      return products.filter(product => storedIds.includes(product.id))
        .map(product => product.id);
    }
  } catch {
    // Keep the list usable if a browser blocks storage or the saved data is damaged.
  }

  return [];
}

function saveIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    return true;
  } catch {
    return false;
  }
}

function renderSavedItems() {
  savedItems.replaceChildren();
  savedItems.hidden = savedIds.length === 0;

  for (const product of products) {
    const isSaved = savedIds.includes(product.id);
    const button = buttons.get(product.id);

    button.dataset.saved = String(isSaved);
    const label = isSaved ? "Remove from preorder list" : "Save for preorder";
    button.textContent = label;
    button.setAttribute("aria-label", `${label}: ${product.name}`);

    if (isSaved) {
      const item = document.createElement("li");
      item.textContent = product.name;
      savedItems.append(item);
    }
  }
}

function toggleSavedProduct(product) {
  const savedIndex = savedIds.indexOf(product.id);
  const isAdding = savedIndex === -1;

  if (isAdding) {
    savedIds.push(product.id);
  } else {
    savedIds.splice(savedIndex, 1);
  }

  const persisted = saveIds();
  renderSavedItems();
  const action = isAdding ? "Added" : "Removed";
  const storageNote = persisted ? "" : " This change is available until you leave the page.";
  status.textContent = `${action} ${product.name}. ${savedIds.length} saved.${storageNote}`;
}

function showProductButtons() {
  for (const product of products) {
    const button = document.createElement("button");
    button.type = "button";
    button.addEventListener("click", () => toggleSavedProduct(product));
    document.getElementById(product.section).parentElement.append(button);
    buttons.set(product.id, button);
  }
}

showProductButtons();
renderSavedItems();
status.textContent = savedIds.length
  ? `Saved list restored. ${savedIds.length} saved.`
  : "Your preorder list is empty.";
panel.hidden = false;
