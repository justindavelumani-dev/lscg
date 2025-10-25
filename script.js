// ======== LOGIN SYSTEM ========

// Admin credentials (change if you want)
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

// --- Admin login ---
const adminForm = document.getElementById("adminLoginForm");
if (adminForm) {
  adminForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("adminUsername").value.trim();
    const p = document.getElementById("adminPassword").value.trim();
    if (u === ADMIN_USER && p === ADMIN_PASS) {
      localStorage.setItem("isAdmin", "true");
      window.location.href = "admin_dashboard.html";
    } else {
      document.getElementById("adminLoginError").textContent =
        "Invalid admin credentials!";
    }
  });
}

// --- Admin logout ---
function logoutAdmin() {
  localStorage.removeItem("isAdmin");
  window.location.href = "admin.html";
}

// --- Student login (simple demo) ---
const userLoginForm = document.getElementById("userLoginForm");
if (userLoginForm) {
  userLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("userEmail").value;
    localStorage.setItem("studentEmail", email);
    window.location.href = "student_dashboard.html";
  });
}

function logoutStudent() {
  localStorage.removeItem("studentEmail");
  window.location.href = "login.html";
}

// ======== EVENTS ========

function loadEvents() {
  const events = JSON.parse(localStorage.getItem("events") || "[]");
  return events;
}

function saveEvents(events) {
  localStorage.setItem("events", JSON.stringify(events));
}

const addEventForm = document.getElementById("addEventForm");
if (addEventForm) {
  addEventForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("eventImage");
    const title = document.getElementById("eventTitle").value;
    const description = document.getElementById("eventDescription").value;
    const date = document.getElementById("eventDate").value;

    const reader = new FileReader();
    reader.onload = function () {
      const imgData = reader.result;
      const events = loadEvents();
      events.push({ id: Date.now(), img: imgData, title, description, date });
      saveEvents(events);
      displayAdminEvents();
      addEventForm.reset();
    };
    reader.readAsDataURL(fileInput.files[0]);
  });
}

function displayAdminEvents() {
  const container = document.getElementById("adminEventList");
  if (!container) return;
  const events = loadEvents();
  container.innerHTML = "";
  events.forEach((ev) => {
    const div = document.createElement("div");
    div.classList.add("event-card");
    div.innerHTML = `
      <img src="${ev.img}" alt="${ev.title}">
      <h3>${ev.title}</h3>
      <p>${ev.description}</p>
      <p><b>Date:</b> ${ev.date}</p>
      <button onclick="deleteEvent(${ev.id})">Delete</button>
    `;
    container.appendChild(div);
  });
}
function deleteEvent(id) {
  let events = loadEvents();
  events = events.filter((e) => e.id !== id);
  saveEvents(events);
  displayAdminEvents();
}

// Student event view
function displayStudentEvents() {
  const container = document.getElementById("studentEventList");
  if (!container) return;
  const events = loadEvents();
  container.innerHTML = "";
  events.forEach((ev) => {
    const div = document.createElement("div");
    div.classList.add("event-card");
    div.innerHTML = `
      <img src="${ev.img}" alt="${ev.title}">
      <h3>${ev.title}</h3>
      <p>${ev.description}</p>
      <p><b>Date:</b> ${ev.date}</p>
    `;
    container.appendChild(div);
  });
}

// ======== FINES ========

function loadFines() {
  return JSON.parse(localStorage.getItem("fines") || "[]");
}

function saveFines(fines) {
  localStorage.setItem("fines", JSON.stringify(fines));
}

const addFineForm = document.getElementById("addFineForm");
if (addFineForm) {
  addFineForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fineName").value;
    const id = document.getElementById("fineID").value;
    const reason = document.getElementById("fineReason").value;
    const amount = document.getElementById("fineAmount").value;
    const fines = loadFines();
    fines.push({ id: Date.now(), name, sid: id, reason, amount, status: "Unpaid" });
    saveFines(fines);
    displayAdminFines();
    addFineForm.reset();
  });
}

function displayAdminFines() {
  const tbody = document.getElementById("finesBody");
  if (!tbody) return;
  const fines = loadFines();
  tbody.innerHTML = "";
  fines.forEach((f) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${f.name}</td>
      <td>${f.sid}</td>
      <td>${f.reason}</td>
      <td>${f.amount}</td>
      <td>${f.status}</td>
      <td>
        <button onclick="toggleFineStatus(${f.id})">Toggle Status</button>
        <button onclick="deleteFine(${f.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}
function toggleFineStatus(id) {
  const fines = loadFines();
  const fine = fines.find((f) => f.id === id);
  fine.status = fine.status === "Paid" ? "Unpaid" : "Paid";
  saveFines(fines);
  displayAdminFines();
}
function deleteFine(id) {
  let fines = loadFines();
  fines = fines.filter((f) => f.id !== id);
  saveFines(fines);
  displayAdminFines();
}

// Student fines view
function displayStudentFines() {
  const tbody = document.getElementById("studentFinesBody");
  if (!tbody) return;
  const fines = loadFines();
  tbody.innerHTML = "";
  fines.forEach((f) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${f.reason}</td>
      <td>${f.amount}</td>
      <td>${f.status}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ======== TABS ========
function showTab(id) {
  document.querySelectorAll(".tab-content").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function showStudentTab(id) {
  document.querySelectorAll(".tab-content").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ======== INIT LOADERS ========
window.addEventListener("DOMContentLoaded", () => {
  displayAdminEvents();
  displayStudentEvents();
  displayAdminFines();
  displayStudentFines();
});
