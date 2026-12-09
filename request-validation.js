"use strict";

const form = document.querySelector("#request form");
const status = document.querySelector("#request-status");
const requiredFields = {
  "full-name": "Enter your full name.",
  email: "Enter your email address.",
  "request-type": "Choose a request type.",
  "item-details": "Enter your item details or question.",
};

function messageFor(field) {
  if (!field.value.trim()) {
    return requiredFields[field.id];
  }

  if (field.type === "email" && field.validity.typeMismatch) {
    return "Enter an email address in the format name@example.com.";
  }

  return "";
}

function showFieldMessage(field, message) {
  const error = document.getElementById(`${field.id}-error`);
  error.textContent = message;
  error.hidden = !message;

  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
}

function checkRequest(event) {
  event.preventDefault();
  let firstInvalid = null;

  for (const fieldId of Object.keys(requiredFields)) {
    const field = document.getElementById(fieldId);
    const message = messageFor(field);
    showFieldMessage(field, message);

    if (message && !firstInvalid) {
      firstInvalid = field;
    }
  }

  if (firstInvalid) {
    status.textContent = "Please correct the marked fields.";
    firstInvalid.focus();
    return;
  }

  status.textContent = "Sample request checked. All required fields are valid.";
}

form.noValidate = true;
form.addEventListener("submit", checkRequest);

for (const fieldId of Object.keys(requiredFields)) {
  const field = document.getElementById(fieldId);
  field.addEventListener("input", () => {
    status.textContent = "";

    if (field.hasAttribute("aria-invalid")) {
      showFieldMessage(field, messageFor(field));
    }
  });
}
