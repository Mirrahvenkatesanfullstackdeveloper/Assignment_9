// Base URL for Mock API (use JSON Server or any mock REST API)
const API_URL = "http://localhost:3000/contacts"; // change if needed

// DOM Elements
const contactForm = document.getElementById("contact-form");
const contactList = document.getElementById("contact-list");
const searchInput = document.getElementById("search");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const contactIdInput = document.getElementById("contact-id");

// ============ FETCH CONTACTS ============
async function fetchContacts() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch contacts");
    const contacts = await res.json();
    displayContacts(contacts);
  } catch (error) {
    alert("Error fetching contacts: " + error.message);
  }
}

// ============ DISPLAY CONTACTS ============
function displayContacts(contacts) {
  contactList.innerHTML = "";
  contacts.forEach((contact) => {
    const li = document.createElement("li");
    li.classList.add("contact-item");
    li.innerHTML = `
      <div>
        <strong>${contact.name}</strong> - ${contact.phone}
      </div>
      <div class="contact-actions">
        <button onclick="editContact(${contact.id}, '${contact.name}', '${contact.phone}')">Edit</button>
        <button onclick="deleteContact(${contact.id})">Delete</button>
      </div>
    `;
    contactList.appendChild(li);
  });
}

// ============ ADD OR UPDATE CONTACT ============
contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const id = contactIdInput.value;

  if (!name || !phone) return alert("Please fill in all fields");

  const contactData = { name, phone };

  try {
    let res;
    if (id) {
      // Update existing contact
      res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });
      alert("Contact updated successfully!");
    } else {
      // Add new contact
      res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });
      alert("Contact added successfully!");
    }

    if (!res.ok) throw new Error("Operation failed");
    contactForm.reset();
    contactIdInput.value = "";
    fetchContacts();
  } catch (error) {
    alert("Error saving contact: " + error.message);
  }
});

// ============ DELETE CONTACT ============
async function deleteContact(id) {
  if (!confirm("Are you sure you want to delete this contact?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete contact");
    alert("Contact deleted!");
    fetchContacts();
  } catch (error) {
    alert("Error deleting contact: " + error.message);
  }
}

// ============ EDIT CONTACT ============
function editContact(id, name, phone) {
  contactIdInput.value = id;
  nameInput.value = name;
  phoneInput.value = phone;
}

// ============ SEARCH CONTACT ============
searchInput.addEventListener("input", async (e) => {
  const query = e.target.value.toLowerCase();
  try {
    const res = await fetch(API_URL);
    const contacts = await res.json();
    const filtered = contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.phone.toLowerCase().includes(query)
    );
    displayContacts(filtered);
  } catch (error) {
    console.error("Search failed", error);
  }
});

// Initialize
fetchContacts();

