// ===============================
// NAV MENU
// ===============================
function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("active");
}

// ===============================
// SCROLL / STICKY CTA
// ===============================
window.addEventListener("scroll", () => {
  const sticky = document.getElementById("stickyCta");
  if (window.scrollY > 300) {
    sticky.classList.add("show");
  } else {
    sticky.classList.remove("show");
  }
});

document.getElementById("stickyClose")?.addEventListener("click", () => {
  document.getElementById("stickyCta").style.display = "none";
});

// ===============================
// TABS PROGRAMME
// ===============================
function switchTab(tab, el) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  el.classList.add("active");

  document.querySelectorAll(".tab-content").forEach(t => t.style.display = "none");
  document.getElementById("tab-" + tab).style.display = "block";
}

// ===============================
// MODULES ACCORDÉON
// ===============================
function tMod(el) {
  el.classList.toggle("open");
}

// ===============================
// QUIZ
// ===============================
let qzStep = 0;

function startQz() {
  document.getElementById("qz-intro").style.display = "none";
  document.getElementById("qz-steps").style.display = "block";
  showStep();
}

function showStep() {
  for (let i = 0; i < 5; i++) {
    const step = document.getElementById("qz-s" + i);
    if (step) step.style.display = (i === qzStep ? "block" : "none");
  }
}

function selOpt(el) {
  el.parentNode.querySelectorAll(".qz-opt").forEach(o => o.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("qzNext").disabled = false;
}

function qzNext() {
  qzStep++;
  if (qzStep < 5) {
    showStep();
  } else {
    document.getElementById("qz-steps").style.display = "none";
    document.getElementById("qz-form").style.display = "block";
  }
}

function qzPrev() {
  if (qzStep > 0) {
    qzStep--;
    showStep();
  }
}

function submitQz() {
  document.getElementById("qz-form").style.display = "none";
  document.getElementById("qz-result").style.display = "block";
}

// ===============================
// LEAD MAGNET EMAIL
// ===============================
function accessLM() {
  const emailInput = document.getElementById("lmEmail");
  const email = emailInput.value.trim();

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(email)) {
    alert("Merci de renseigner une adresse email valide 🙂");
    emailInput.focus();
    return;
  }

  emailInput.style.border = "2px solid #4CAF50";

  setTimeout(() => {
    window.location.href =
      "https://app.salomesebbag-osteopathe.systeme.io/3d0595ef?email=" +
      encodeURIComponent(email);
  }, 300);
}

// ENTER KEY
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("lmEmail");
  if (input) {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") accessLM();
    });
  }
});

// ===============================
// POPUP SYSTEME.IO (PERFORME)
// ===============================
window.openPerformePopup = function () {
  const script = document.createElement("script");
  script.src =
    "https://salomesebbag-osteopathe.systeme.io/public/remote/page/404719527d44cb062846116708779c3c4eaeb201.js";
  script.async = true;

  document.body.appendChild(script);
};
