const form = document.getElementById("registrationForm");

// 1. initialized user records array by loading from localStorage or creating an empty one.
let userRecords = JSON.parse(localStorage.getItem("userRecords")) || [];

// Function to save the array to localStorage
function saveRecords() {
  localStorage.setItem("userRecords", JSON.stringify(userRecords));
}

// Function to display records in a table
function displayRecords() {
  const recordsTableDiv = document.getElementById("recordsTable");
  recordsTableDiv.innerHTML = "";

  if (userRecords.length === 0) {
    recordsTableDiv.innerHTML = "<p>No records found.</p>";
    return;
  }

  const table = document.createElement("table");
  table.innerHTML = `
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Email</th>
                    <th>Phone</th>
                </tr>
            </thead>
            <tbody>
            </tbody>
        `;
  const tbody = table.querySelector("tbody");

  userRecords.forEach((user) => {
    const row = document.createElement("tr");
    row.innerHTML = `
                <td>${user.firstName} ${user.lastName}</td>
                <td>${user.age}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
            `;
    tbody.appendChild(row);
  });

  recordsTableDiv.appendChild(table);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  clearErrors();

  const isFormValid = validateForm();

  if (isFormValid) {
    // 2. Create an object user from the form data
    const newUser = {
      firstName: document.getElementById("firstName").value.trim(),
      lastName: document.getElementById("lastName").value.trim(),
      age: document.getElementById("age").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      address: document.getElementById("address").value.trim(),
    };

    // 3. add object to the array
    userRecords.push(newUser);

    // 4. Save  array to localStorage
    saveRecords();

    alert("Registration Successful!");
    form.reset();

    // 5. Re-display the records to include the new one
    displayRecords();
  }
});

// Validation and Error Handling Functions

function validateForm() {
  let isValid = true;
  const nameRegex = /^[a-zA-Z]{2,}$/;
  const ageRegex = /^(1[8-9]|[2-9][0-9])$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10}$/;

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const age = document.getElementById("age").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  if (!nameRegex.test(firstName)) {
    showError("firstNameError", "First name must be at least 2 letters.");
    isValid = false;
  }
  if (!nameRegex.test(lastName)) {
    showError("lastNameError", "Last name must be at least 2 letters.");
    isValid = false;
  }
  if (!ageRegex.test(age)) {
    showError("ageError", "Age must be a number between 18 and 99.");
    isValid = false;
  }
  if (!emailRegex.test(email)) {
    showError("emailError", "Please enter a valid email address.");
    isValid = false;
  }
  if (!phoneRegex.test(phone)) {
    showError("phoneError", "Phone number must be 10 digits.");
    isValid = false;
  }
  if (address === "") {
    showError("addressError", "Address cannot be empty.");
    isValid = false;
  }
  return isValid;
}

function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

function clearErrors() {
  const errorElements = document.querySelectorAll(".error");
  errorElements.forEach((element) => {
    element.textContent = "";
  });
}

// initial display of records on page load
document.addEventListener("DOMContentLoaded", displayRecords);
