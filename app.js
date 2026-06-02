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

// Fonction personnalisé qui permet de en cas d'erreur, de nous generiez un message
const setError = (element, message) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error-message");

  errorDisplay.innerText = message;
  inputControl.classList.add("error");
  inputControl.classList.remove("success");
};

// Fonction personnalisé qui passera en vert si le form est valid
const setSuccess = (element) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error-message");

  errorDisplay.innerText = "";
  inputControl.classList.add("success");
  inputControl.classList.remove("error");
};

// Fonction regex qui nous permettra de definir comment le model email doit se ressembler
const isEmailValid = (email) => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+(-?[a-zA-Z]+)*\.[a-zA-Z]{2,}$/;
  const value = String(email).toLowerCase();

  if (!re.test(value)) return;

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

  if (nameValue === "" || nameValue == null || nameValue < 3) {
    setError(name, "Le nom ne doit pas être vide et devait doit contenir au moins 3 caractéres");
  } else {
    setSuccess(name);
  }
  if (firstNameValue === "" || firstNameValue == null || firstNameValue < 3) {
    setError(firstName, "Le prénom ne doit pas être vide et devait doit contenir au moins 3 caractéres");
  } else {
    setSuccess(firstName);
  }
  if (emailValue === "" || emailValue == null || !isEmailValid(emailValue)) {
    setError(email, "L'email ne doit pas être vide et doit respecter cette format: test@.exemple.com");
  } else {
    setSuccess(email);
  }
  if (domaineValue === "" || domaineValue == null) {
    setError(domaine, "Veuillez choisir un domaine");
  } else {
    setSuccess(domaine);
  }

  if (!workRhythmChecked) {
    setError(workRhythmError, "Le rythme ne doit pas être vide. Vous devez choisir au moins un rythme");
  } else {
    setSuccess(workRhythmError);
  }

  if (!interestChecked || interestChecked.length < 2) {
    setError(interestError, "Vous devez choisir au moins 2 centres d'intérêts");
  } else {
    setSuccess(interestError);
  }

  if (presentationValue === "" || presentationValue == null || presentationValue.length < 25 || presentationValue.length > 255) {
    setError(presentation, "La présentation ne doit être pas vide et devait contenir au 25 caractères");
  } else {
    setSuccess(presentation);
  }
};

// Evenement
form.addEventListener("submit", (e) => {
  e.preventDefault();
  validateInput();
});

presentation.addEventListener("input", () => {
  const remainingChar = maxChar - presentation.value.length;
  presentationCount.textContent = `${remainingChar} caractères restants`;
});

name.addEventListener("blur", () => {
  const nameValue = name.value.trim();
  if (nameValue === "" || nameValue == null || nameValue < 3) {
    setError(name, "Le nom ne doit pas être vide et devait doit contenir au moins 3 caractéres");
  } else {
    setSuccess(name);
  }
});

firstName.addEventListener("blur", () => {
  const firstNameValue = firstName.value.trim();
  if (firstNameValue === "" || firstNameValue == null || firstNameValue < 3) {
    setError(firstName, "Le prénom ne doit pas être vide et devait doit contenir au moins 3 caractéres");
  } else {
    setSuccess(firstName);
  }
});

email.addEventListener("blur", () => {
  const emailValue = email.value.trim();
  if (emailValue === "" || emailValue == null) {
    setError(email, "L'email ne doit pas être vide et doit respecter cette format: test@.exemple.com");
  } else if (!isEmailValid(emailValue)) {
    setError(email, "Assure toi que l'email est valide: gmail.com, icloud.com, simplon.sn");
  } else {
    setSuccess(email);
  }
});
domaine.addEventListener("blur", () => {
  const domaineValue = domaine.value.trim();
  if (domaineValue === "" || domaineValue == null) {
    setError(domaine, "Veuillez choisir un domaine");
  } else {
    setSuccess(domaine);
  }
});
presentation.addEventListener("blur", () => {
  const presentationValue = presentation.value.trim();
  if (presentation < 23 || presentationValue != null || presentationValue != "") {
    setError(presentation, "La presentation ne doit pas être vide et devait doit contenir au moins 23 caractéres");
  } else {
    setSuccess(presentation);
  }
});
