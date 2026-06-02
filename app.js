const form = document.getElementById("myForm");
const name = document.getElementById("name");
const firstName = document.getElementById("firstName");
const email = document.getElementById("email");
const country = document.getElementById("country");
const presentation = document.getElementById("presentation");
const presentationCount = document.getElementById("presentationCount");
const maxChars = 255;

const setError = (element, message) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error");

  errorDisplay.innerText = message;

  inputControl.classList.add("error");
  inputControl.classList.remove("success");
};

const setSuccess = (element) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error");

  errorDisplay.innerText = "";

  inputControl.classList.add("success");
  inputControl.classList.remove("error");
};

const isValidEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};

const validateInputs = () => {
  const nameValue = name.value.trim();
  const firstNameValue = firstName.value.trim();
  const emailValue = email.value.trim();
  const countryValue = country.value.trim();
  const presentationValue = presentation.value.trim();

  const workRhythmChecked = document.querySelector('input[name="workRhythm"]:checked');
  const interestChecked = document.querySelectorAll('input[name="interest"]:checked');

  if (nameValue === "" || nameValue == null || nameValue.length < 3) {
    setError(name, "Le nom ne doit pas être vide et doit contenir au moins 3 caractères");
  } else {
    setSuccess(name);
  }

  if (firstNameValue === "" || firstNameValue == null || firstNameValue.length < 3) {
    setError(firstName, "Le prénom ne doit pas être vide et doit contenir au moins 3 caractères");
  } else {
    setSuccess(firstName);
  }

  if (emailValue === "" || emailValue == null || !isValidEmail(emailValue)) {
    setError(email, "L'email ne doit pas être vide et doit être valide");
  } else {
    setSuccess(email);
  }
  if (countryValue === "" || countryValue == null) {
    setError(country, "Le pays ne doit pas être vide");
  } else {
    setSuccess(country);
  }

  if (!workRhythmChecked) {
    setError(document.getElementById("workRhythmError"), "Le rythme de travail ne doit pas être vide");
  } else {
    setSuccess(document.getElementById("workRhythmError"));
  }

  if (interestChecked.length < 2) {
    setError(document.getElementById("interestError"), "Au moins deux passions doivent être sélectionnées");
  } else {
    setSuccess(document.getElementById("interestError"));
  }

  if (presentationValue === "" || presentationValue == null || presentationValue.length < 25 || presentationValue.length > 255) {
    setError(presentation, "La présentation doit contenir entre 25 et 255 caractères");
  } else {
    setSuccess(presentation);
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  validateInputs();
});

presentation.addEventListener("input", () => {
  const remainingChars = maxChars - presentation.value.length;
  presentationCount.textContent = `${remainingChars} caractères restants`;
});
