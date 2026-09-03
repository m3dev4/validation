// Importation des elements "id" depuis html
const form = document.getElementById("myForm");
const name = document.getElementById("name");
const firstName = document.getElementById("firstName");
const email = document.getElementById("email");
const domaine = document.getElementById("domaine");
const presentation = document.getElementById("presentation");
const presentationCount = document.getElementById("presentationCount");
const workRhythmError = document.getElementById("workRhythmError");
const interestError = document.getElementById("interestError");

// init des cararctere qui nous permettra de faire la décrémentation
let maxChar = 255;

// --- Plages de valeurs autorisées ---
const allowedDomaines = ["Frontend", "Backend", "Design/UX", "Data"];
const allowedInterests = ["veille", "gaming", "sport", "musique", "lecture"];
const allowedWorkRhythms = ["morning", "evening"];

// Fonction personnalisé qui permet de en cas d'erreur, de nous generiez un message
const setError = (element, message) => {
  const inputControl = element.closest(".input-control");
  const errorDisplay = inputControl.querySelector(".error-message");

  errorDisplay.innerText = message;
  inputControl.classList.add("error");
  inputControl.classList.remove("success");
};

// Fonction personnalisé qui passera en vert si le form est valid
const setSuccess = (element) => {
  const inputControl = element.closest(".input-control");
  const errorDisplay = inputControl.querySelector(".error-message");

  errorDisplay.innerText = "";
  inputControl.classList.add("success");
  inputControl.classList.remove("error");
};

// Fonction regex qui nous permettra de definir comment le model email doit se ressembler
const isEmailValid = (email) => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+(-?[a-zA-Z]+)*\.[a-zA-Z]{2,}$/;
  const value = String(email).toLowerCase();

  if (!re.test(value)) return false;

  const domain = value.split("@")[1];

  const allowedDomain = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "simplon.co", "simplon.sn"];

  return allowedDomain.includes(domain);
};

// fonction du validation
const validateInput = () => {
  const nameValue = name.value.trim();
  const firstNameValue = firstName.value.trim();
  const emailValue = email.value.trim();
  const domaineValue = domaine.value.trim();
  const presentationValue = presentation.value.trim();

  const workRhythmChecked = document.querySelector('input[name="workRhythm"]:checked');
  const interestChecked = document.querySelectorAll('input[name="interest"]:checked');

  let isValid = true;

  // --- Nom ---
  if (nameValue === "" || nameValue.length < 3) {
    setError(name, "Le nom ne doit pas être vide et doit contenir au moins 3 caractères");
    isValid = false;
  } else {
    setSuccess(name);
  }

  // --- Prénom ---
  if (firstNameValue === "" || firstNameValue.length < 3) {
    setError(firstName, "Le prénom ne doit pas être vide et doit contenir au moins 3 caractères");
    isValid = false;
  } else {
    setSuccess(firstName);
  }

  // --- Email ---
  if (emailValue === "" || !isEmailValid(emailValue)) {
    setError(email, "L'email ne doit pas être vide et doit respecter ce format: test@exemple.com");
    isValid = false;
  } else {
    setSuccess(email);
  }

  // --- Domaine : vérifier que la valeur fait partie de la plage autorisée ---
  if (domaineValue === "" || !allowedDomaines.includes(domaineValue)) {
    setError(domaine, "Veuillez choisir un domaine valide parmi : " + allowedDomaines.join(", "));
    isValid = false;
  } else {
    setSuccess(domaine);
  }

  // --- Rythme de travail : vérifier que la valeur est dans la plage autorisée ---
  if (!workRhythmChecked || !allowedWorkRhythms.includes(workRhythmChecked.value)) {
    workRhythmError.innerText = "Vous devez choisir un rythme valide : ☀️ Early Bird ou 🦉 Night Owl";
    workRhythmError.closest(".input-control").classList.add("error");
    workRhythmError.closest(".input-control").classList.remove("success");
    isValid = false;
  } else {
    workRhythmError.innerText = "";
    workRhythmError.closest(".input-control").classList.add("success");
    workRhythmError.closest(".input-control").classList.remove("error");
  }

  // --- Centres d'intérêt : vérifier que chaque valeur cochée est dans la plage autorisée ET au moins 2 ---
  const interestValues = Array.from(interestChecked).map((cb) => cb.value);
  const allInterestsValid = interestValues.every((v) => allowedInterests.includes(v));

  if (!interestChecked || interestChecked.length < 2 || !allInterestsValid) {
    let msg = "Vous devez choisir au moins 2 centres d'intérêts";
    if (!allInterestsValid) {
      msg = "Certaines valeurs sélectionnées ne sont pas valides. Choix autorisés : " + allowedInterests.join(", ");
    }
    interestError.innerText = msg;
    interestError.closest(".input-control").classList.add("error");
    interestError.closest(".input-control").classList.remove("success");
    isValid = false;
  } else {
    interestError.innerText = "";
    interestError.closest(".input-control").classList.add("success");
    interestError.closest(".input-control").classList.remove("error");
  }

  // --- Présentation ---
  if (presentationValue === "" || presentationValue.length < 25 || presentationValue.length > 255) {
    setError(presentation, "La présentation ne doit pas être vide et doit contenir entre 25 et 255 caractères");
    isValid = false;
  } else {
    setSuccess(presentation);
  }

  // --- Si tout est valide, afficher un message de succès ---
  if (isValid) {
    showSuccessModal();
  }
};

// --- Modal de succès ---
const showSuccessModal = () => {
  // Supprimer un éventuel ancien modal
  const existingModal = document.getElementById("successModal");
  if (existingModal) existingModal.remove();

  const modal = document.createElement("div");
  modal.id = "successModal";
  modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm";
  modal.style.animation = "fadeIn 0.3s ease";

  modal.innerHTML = `
    <div class="bg-base-100 rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 text-center" style="animation: scaleIn 0.3s ease">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="text-2xl font-bold text-success mb-2">Formulaire envoyé !</h2>
      <p class="text-base-content/70 mb-6">Ton profil a été validé avec succès. Bienvenue dans l'aventure !</p>
      <button id="closeModal" class="btn btn-primary w-full">Fermer</button>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById("closeModal").addEventListener("click", () => {
    modal.style.animation = "fadeOut 0.3s ease";
    setTimeout(() => modal.remove(), 280);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.animation = "fadeOut 0.3s ease";
      setTimeout(() => modal.remove(), 280);
    }
  });
};

// Evenement
form.addEventListener("submit", (e) => {
  e.preventDefault();
  validateInput();
});

presentation.addEventListener("input", () => {
  const remainingChar = maxChar - presentation.value.length;
  presentationCount.textContent = `${remainingChar} caractères restants`;

  // Couleur dynamique selon les caractères restants
  if (remainingChar < 0) {
    presentationCount.classList.add("text-error");
    presentationCount.classList.remove("text-warning", "text-success");
  } else if (remainingChar < 30) {
    presentationCount.classList.add("text-warning");
    presentationCount.classList.remove("text-error", "text-success");
  } else {
    presentationCount.classList.remove("text-error", "text-warning");
  }
});

// --- Validation en temps réel (blur) ---

name.addEventListener("blur", () => {
  const nameValue = name.value.trim();
  if (nameValue === "" || nameValue.length < 3) {
    setError(name, "Le nom ne doit pas être vide et doit contenir au moins 3 caractères");
  } else {
    setSuccess(name);
  }
});

firstName.addEventListener("blur", () => {
  const firstNameValue = firstName.value.trim();
  if (firstNameValue === "" || firstNameValue.length < 3) {
    setError(firstName, "Le prénom ne doit pas être vide et doit contenir au moins 3 caractères");
  } else {
    setSuccess(firstName);
  }
});

email.addEventListener("blur", () => {
  const emailValue = email.value.trim();
  if (emailValue === "" || emailValue == null) {
    setError(email, "L'email ne doit pas être vide et doit respecter ce format: test@exemple.com");
  } else if (!isEmailValid(emailValue)) {
    setError(email, "Assure-toi que l'email est valide : gmail.com, icloud.com, simplon.sn, etc.");
  } else {
    setSuccess(email);
  }
});

domaine.addEventListener("change", () => {
  const domaineValue = domaine.value.trim();
  if (domaineValue === "" || !allowedDomaines.includes(domaineValue)) {
    setError(domaine, "Veuillez choisir un domaine valide parmi : " + allowedDomaines.join(", "));
  } else {
    setSuccess(domaine);
  }
});

// Validation en temps réel pour les radios (rythme de travail)
document.querySelectorAll('input[name="workRhythm"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    const checked = document.querySelector('input[name="workRhythm"]:checked');
    if (checked && allowedWorkRhythms.includes(checked.value)) {
      workRhythmError.innerText = "";
      workRhythmError.closest(".input-control").classList.add("success");
      workRhythmError.closest(".input-control").classList.remove("error");
    }
  });
});

// Validation en temps réel pour les checkboxes (centres d'intérêt)
document.querySelectorAll('input[name="interest"]').forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const checked = document.querySelectorAll('input[name="interest"]:checked');
    const values = Array.from(checked).map((cb) => cb.value);
    const allValid = values.every((v) => allowedInterests.includes(v));

    if (checked.length >= 2 && allValid) {
      interestError.innerText = "";
      interestError.closest(".input-control").classList.add("success");
      interestError.closest(".input-control").classList.remove("error");
    } else if (checked.length > 0 && checked.length < 2) {
      interestError.innerText = `Encore ${2 - checked.length} centre(s) d'intérêt à sélectionner`;
      interestError.closest(".input-control").classList.add("error");
      interestError.closest(".input-control").classList.remove("success");
    }
  });
});

presentation.addEventListener("blur", () => {
  const presentationValue = presentation.value.trim();
  if (presentationValue === "" || presentationValue.length < 25) {
    setError(presentation, "La présentation ne doit pas être vide et doit contenir au moins 25 caractères");
  } else if (presentationValue.length > 255) {
    setError(presentation, "La présentation ne doit pas dépasser 255 caractères");
  } else {
    setSuccess(presentation);
  }
});
