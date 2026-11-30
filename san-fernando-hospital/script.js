// JavaScript Basics (Varioables)
const hospitalName = "San Fernando Hospital";
let appointmentCount = 0;
var currentFilter = "All";
const currentHour = new Date().getHours();
const currentDay = new Date().getDay();
let isOpenNow = currentDay !== 0 && currentHour >= 8 && currentHour < 20;

// Objects
const hospital = {
  name: hospitalName,
  tagline: "Compassionate care by experienced professionals. Modern facilities. Advanced care. Better health.",
  address: "MacArthur Highway, San Fernando",
  phone: "(045) 000-0000",
  email: "info@sanfernandohospital.ph",
  hours: { weekdays: "Mon – Sat: 8:00 AM – 8:00 PM", emergency: "Emergency: open 24/7" },
  contactLine() { return this.address + " • " + this.phone; }
};

const stats = {
  years: { value: "20+", label: "Years of Experience" },
  doctors: { value: 0, label: "Expert Doctors" },
  patients: { value: "20K+", label: "Happy Patients" },
  rating: { value: "98%", label: "Patient Satisfaction" }
};

const icons = {
  cross: '<path d="M12 5v14M5 12h14"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  child: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
  ambulance: '<path d="M3 16V7h11v9M14 10h4l3 3v3h-2M3 16h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 3-5.5 6-5.5s6 2 6 5.5M16 5a3 3 0 0 1 0 6M18 14.5c2 .6 3 2.3 3 5.5"/>',
  steth: '<path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v2a4 4 0 0 0 8 0v-1"/><circle cx="18" cy="12" r="2"/>',
  mother: '<circle cx="10" cy="6" r="3"/><path d="M5 21c0-5 1-8 5-8s5 3 5 7M15 11c3 0 4 3 2 6"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  logo: '<path d="M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.200-8 11-8 11z"/><path d="M12 9v5M9.500 11.500h5"/>'
};

const photos = { hero: "herodoctor", lobby: "hospitallobby" };

// Factory
function createDoctor(name, dept, schedule, photo = "", available = true) {
  return {
    name, dept, schedule, photo, available,
    profile() { return name + " (" + dept + ")"; }
  };
}

let nextAppointmentId = 1;
const createAppointment = (patient, phone, doctor, date, time) =>
  ({ id: nextAppointmentId++, patient, phone, doctor, date, time, status: "Confirmed" });

// Singleton Pattern
const AccessibilitySettings = (function () {
  let instance;
  function createInstance() {
    const state = { textSize: 100, theme: "auto", smoothScroll: true };
    return {
      changeTextSize(step) { state.textSize = Math.min(130, Math.max(90, state.textSize + step)); },
      setTheme(name) { state.theme = name; },
      toggleSmooth() { state.smoothScroll = !state.smoothScroll; },
      reset() { state.textSize = 100; state.theme = "auto"; state.smoothScroll = true; },
      get() { return state; }
    };
  }
  return {
    getInstance() {
      if (!instance) { instance = createInstance(); }
      return instance;
    }
  };
})();

const settings = AccessibilitySettings.getInstance();
const checkSingleton = () => AccessibilitySettings.getInstance() === AccessibilitySettings.getInstance();

// Arrays
const menuItems = ["Home", "Departments", "Doctors", "About", "Patient Services", "Reviews", "Contact"];
const photoTypes = ["jfif", "jpg", "png", "jpeg", "webp"];
const timeSlots = ["8:00 AM", "10:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"];
const whyPoints = ["Experienced and caring doctors", "Modern equipment and facilities", "Personalized treatment plans", "Comfortable and friendly environment"];

const highlights = [
  { icon: "ambulance", title: "Emergency Care", text: "24/7 for medical emergencies" },
  { icon: "calendar", title: "Easy Appointments", text: "Book online in just a few steps" },
  { icon: "shield", title: "Insurance Accepted", text: "We accept most major insurance plans" },
  { icon: "users", title: "Trusted by Patients", text: "20,000+ patients trust our care" }
];

const departments = [
  { name: "General Medicine", icon: "steth", desc: "Comprehensive care for all ages" },
  { name: "Cardiology", icon: "heart", desc: "Heart care by specialized experts" },
  { name: "Pediatrics", icon: "child", desc: "Gentle and expert care for your children" },
  { name: "Emergency", icon: "ambulance", desc: "24/7 urgent and trauma care" },
  { name: "Maternity", icon: "mother", desc: "Prenatal, delivery and newborn care" },
  { name: "Laboratory", icon: "flask", desc: "Accurate testing for better diagnosis" }
];

const doctors = [
  createDoctor("Dr. Maria Santos", "Pediatrics", "Mon–Fri, 8 AM–4 PM", "maria"),
  createDoctor("Dr. Jose Reyes", "Cardiology", "Tue & Thu, 9 AM–3 PM", "jose"),
  createDoctor("Dr. Ana Dizon", "Emergency", "Daily, rotating shifts", "ana"),
  createDoctor("Dr. Paolo Cruz", "Laboratory", "Mon–Sat, 7 AM–2 PM", "paolo", false),
  createDoctor("Dr. Liza Mendoza", "Maternity", "Mon, Wed, Fri, 10 AM–5 PM", "liza"),
  createDoctor("Dr. Carlo Navarro", "General Medicine", "Mon–Sat, 8 AM–5 PM", "carlo")
];

const reviews = [
  { name: "Sarah J.", place: "San Fernando", text: "The doctors and staff are amazing! They truly care about their patients." },
  { name: "Michael T.", place: "San Fernando", text: "Very clean clinic and professional team. Booking online was easy." },
  { name: "Emily R.", place: "San Fernando", text: "I highly recommend this hospital for quality healthcare and friendly service." }
];

const appointments = [];

// Functionss
function icon(name, size = "1em") {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

const formatDate = (d) => new Date(d + "T00:00").toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
const initials = (name) => name.replace("Dr. ", "").split(" ").map(w => w[0]).join("");

const showToast = function (message) {
  const t = document.getElementById("toast");
  t.textContent = message;
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 2600);
};

function renderHeader() {
  document.getElementById("topInfo").innerHTML =
    `<span>${icon("pin")} ${hospital.address}</span><span>${icon("phone")} ${hospital.phone}</span>` +
    `<span>${icon("mail")} ${hospital.email}</span><span>${icon("clock")} ${hospital.hours.weekdays} • ${isOpenNow ? "Open now" : "Closed now"}</span>`;
  document.getElementById("logo").innerHTML =
    `${icon("logo")}<div class="nm">${hospital.name.replace(" Hospital", "")}<span class="sb">HOSPITAL</span></div>`;
  document.getElementById("menu").innerHTML = menuItems
    .map(m => `<li><a href="#${m.toLowerCase().replace(" ", "")}">${m}</a></li>`).join("");
  document.getElementById("heroText").textContent = hospital.tagline;
  document.getElementById("quickInfo").innerHTML =
    `<p>${icon("phone")} Hotline: ${hospital.phone}</p><p>${icon("clock")} ${hospital.hours.emergency}</p><p>${icon("pin")} ${hospital.address}</p>`;
  document.getElementById("mini").innerHTML = ["Expert Doctors", "Advanced Facilities", "Patient First"]
    .map((t, i) => `<div>${icon(["users", "steth", "heart"][i])}<span>${t}</span></div>`).join("");
  document.getElementById("strip").innerHTML = highlights
    .map(h => `<div>${icon(h.icon)}<span><b>${h.title}</b>${h.text}</span></div>`).join("");
  document.getElementById("whyList").innerHTML = whyPoints.map(p => `<li>${p}</li>`).join("");
  document.getElementById("footCols").innerHTML =
    `<div><div class="logo">${icon("logo")}<div class="nm">San Fernando<span class="sb">HOSPITAL</span></div></div>
       <p style="margin-top:12px">Committed to providing exceptional healthcare with compassion, expertise and advanced technology.</p></div>
     <div><h4>Quick Links</h4>${menuItems.map(m => `<p>${m}</p>`).join("")}</div>
     <div><h4>Our Services</h4>${departments.map(d => `<p>${d.name}</p>`).join("")}</div>
     <div><h4>Contact Us</h4><p>${hospital.contactLine()}</p><p>${hospital.email}</p><p>${hospital.hours.weekdays}</p><p>${hospital.hours.emergency}</p></div>`;
  document.getElementById("copy").textContent = "© 2026 " + hospital.name + ". All rights reserved.";
}

function renderStats() {
  stats.doctors.value = doctors.length + "+";
  const box = document.getElementById("stats");
  box.innerHTML = "";
  for (const key in stats) {
    box.innerHTML += `<div class="stat"><b>${stats[key].value}</b><span>${stats[key].label}</span></div>`;
  }
}

function renderDepartments() {
  document.getElementById("deptGrid").innerHTML = departments.map(d =>
    `<div class="card"><div class="ico">${icon(d.icon)}</div><h3>${d.name}</h3><p>${d.desc}</p><a href="#patientservices">Learn More →</a></div>`).join("");
}

function renderFilters() {
  const names = ["All", ...departments.map(d => d.name)];
  document.getElementById("filters").innerHTML = names
    .map(n => `<button class="chip ${n === currentFilter ? "on" : ""}" onclick="setFilter('${n}')">${n}</button>`).join("");
}

function setFilter(name) {
  currentFilter = name;
  renderFilters();
  renderDoctors();
}

function renderDoctors() {
  const list = currentFilter === "All" ? doctors : doctors.filter(d => d.dept === currentFilter);
  document.getElementById("docGrid").innerHTML = list.map(d =>
    `<div class="card doc"><div class="avatar">${d.photo ? `<img src="${photoPath(d.photo)}" data-name="${d.photo}" data-try="0" alt="${d.name}" onerror="nextPhoto(this)">` : initials(d.name)}</div>
     <h3>${d.name}</h3><p>${d.dept}<br>${d.schedule}</p>
     <span class="tag ${d.available ? "ok" : "off"}">${d.available ? "Available" : "On leave"}</span></div>`).join("");
}

function renderReviews() {
  document.getElementById("reviewGrid").innerHTML = reviews.map(r =>
    `<div class="card"><div class="stars">★★★★★</div><p style="margin-top:8px">“${r.text}”</p>
     <div class="who"><div class="avatar">${initials(r.name)}</div><div><b>${r.name}</b><br>${r.place}</div></div></div>`).join("");
}

function fillSelects() {
  document.getElementById("pDept").innerHTML = `<option value="">Select department</option>` + departments.map(d => `<option>${d.name}</option>`).join("");
  document.getElementById("pTime").innerHTML = `<option value="">Choose time</option>` + timeSlots.map(t => `<option>${t}</option>`).join("");
  fillDoctorSelect("");
}

function fillDoctorSelect(dept) {
  const open = doctors.filter(d => d.available && (dept === "" || d.dept === dept));
  document.getElementById("pDoctor").innerHTML = `<option value="">Select doctor</option>` + open.map(d => `<option>${d.profile()}</option>`).join("");
}

function bookAppointment() {
  const patient = document.getElementById("pName").value.trim();
  const phone = document.getElementById("pPhone").value.trim();
  const doctor = document.getElementById("pDoctor").value;
  const date = document.getElementById("pDate").value;
  const time = document.getElementById("pTime").value;
  if (!patient || !phone || !doctor || !date || !time) { showToast("Please complete all fields."); return; }
  appointments.push(createAppointment(patient, phone, doctor, date, time));
  appointmentCount++;
  document.getElementById("apptSection").style.display = "block";
  document.getElementById("apptCount").textContent = appointmentCount;
  document.getElementById("appts").innerHTML = appointments.map(a =>
    `<li><b>${a.patient}</b> with ${a.doctor} on ${formatDate(a.date)} at ${a.time}</li>`).join("");
  document.getElementById("pName").value = "";
  document.getElementById("pPhone").value = "";
  showToast("Appointment confirmed for " + patient + "!");
}

function applySettings() {
  const s = settings.get();
  document.body.style.zoom = s.textSize / 100;
  if (s.theme === "auto") { document.documentElement.removeAttribute("data-theme"); }
  else { document.documentElement.setAttribute("data-theme", s.theme); }
  document.documentElement.style.scrollBehavior = s.smoothScroll ? "smooth" : "auto";
  document.getElementById("sizeLabel").textContent = s.textSize + "%";
  document.getElementById("motionLabel").textContent = s.smoothScroll ? "On" : "Off";
  document.getElementById("themeLight").classList.toggle("on", s.theme === "light");
  document.getElementById("themeDark").classList.toggle("on", s.theme === "dark");
  document.getElementById("singletonCheck").textContent =
    "Singleton check: getInstance() === getInstance() → " + checkSingleton();
}

function toggleProof() {
  const proof = document.getElementById("singletonCheck");
  proof.hidden = !proof.hidden;
  document.getElementById("proofBtn").textContent = proof.hidden ? "Show Proof" : "Hide Proof";
}

function changeTextSize(step) { settings.changeTextSize(step); applySettings(); }
function setTheme(name) { settings.setTheme(name); applySettings(); }
function toggleSmooth() { settings.toggleSmooth(); applySettings(); }
function resetSettings() { settings.reset(); applySettings(); showToast("Settings reset to default."); }

function subscribe() {
  const email = document.getElementById("email").value;
  if (!email.includes("@")) { showToast("Please enter a valid email."); return; }
  document.getElementById("email").value = "";
  showToast("Thank you for subscribing!");
}

const hasExtension = (name) => /\.[a-z0-9]+$/i.test(name);
const photoPath = (name, i = 0) => hasExtension(name) ? name : name + "." + photoTypes[i];
const placeholderHTML = (label) => `<div class="ph">${icon("camera")}<b>Add photo</b><span>${label}</span></div>`;

function nextPhoto(img) {
  const n = Number(img.dataset.try) + 1;
  if (!hasExtension(img.dataset.name) && n < photoTypes.length) {
    img.dataset.try = n;
    img.src = photoPath(img.dataset.name, n);
  } else if (img.parentElement.classList.contains("slot")) {
    img.parentElement.innerHTML = placeholderHTML(img.alt);
  } else {
    img.parentElement.textContent = initials(img.alt);
  }
}

function setupPhotoSlots() {
  document.querySelectorAll(".slot").forEach(slot => {
    const key = slot.dataset.key;
    const show = (src) => { slot.innerHTML = `<img src="${src}" alt="${slot.dataset.label}">`; };
    slot.innerHTML = placeholderHTML(slot.dataset.label);
    if (photos[key]) {
      slot.innerHTML = `<img src="${photoPath(photos[key])}" data-name="${photos[key]}" data-try="0" alt="${slot.dataset.label}" onerror="nextPhoto(this)">`;
    }
    slot.onclick = () => {
      const f = document.createElement("input");
      f.type = "file";
      f.accept = "image/*";
      f.onchange = () => {
        const r = new FileReader();
        r.onload = e => show(e.target.result);
        r.readAsDataURL(f.files[0]);
      };
      f.click();
    };
  });
}

// Startt
renderHeader();
renderStats();
renderDepartments();
renderFilters();
renderDoctors();
renderReviews();
fillSelects();
setupPhotoSlots();
applySettings();