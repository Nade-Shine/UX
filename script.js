const btn = document.getElementById("btn");
const text = document.getElementById("text");
const nameInput = document.getElementById("username");
const emailInput = document.getElementById("useremail");
const myForm = document.getElementById("myForm");
const resultList = document.getElementById("resultList");
const nameRegExpRu = /^[А-Яа-яЁё]+(?:[ -][А-Яа-яЁё]+)*$/;
const nameRegExpEn = /^[A-Za-z]+(?:[ -][A-Za-z]+)*$/;
const emailRegExp = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const output = (err, t) => {
  if (err) {
    return console.log("Something went wrong loading translations", err);
  }

  text.textContent = t("text");
  btn.textContent = t("changeLang");

  nameInput.placeholder = t("form.namePlaceholder");
  emailInput.placeholder = t("form.emailPlaceholder");

  document.getElementById("agreeText").textContent = t("form.agree");

  document.querySelector("#myForm button[type='submit']").textContent =
    t("form.submitBtn");

  document.querySelector("#resultBlock h3").textContent =
    t("form.resultTitle");

  document.documentElement.lang = i18next.language;
};

i18next.init({
  lng: "ru",
  fallbackLng: "ru",

  resources: {
    en: {
      translation: {
        text: "Hello, I'm glad to seee you!",
        changeLang: "Change language",

        form: {
          namePlaceholder: "Your name",
          emailPlaceholder: "Email",
          agree: "I agree to the terms",
          submitBtn: "Send",
          resultTitle: "Entered data:"
        }
      }
    },

    ru: {
      translation: {
        text: "Здравствуйте, рад Вас видеть!",
        changeLang: "Сменить язык",

        form: {
          namePlaceholder: "Ваше имя",
          emailPlaceholder: "Почта",
          agree: "Согласен с условиями",
          submitBtn: "Отправить",
          resultTitle: "Введенные данные:"
        }
      }
    }
  }
}, output);


btn.addEventListener("click", () => {
  const lang = i18next.language === "en" ? "ru" : "en";
  i18next.changeLanguage(lang, output);
});

function validateField(inputElement, regExp) {
  const value = inputElement.value.trim();

  if (value === "" || !regExp.test(value)) {
    inputElement.classList.add("invalid");
    inputElement.setAttribute("aria-invalid", "true");
    return false;
  }

  inputElement.classList.remove("invalid");
  inputElement.setAttribute("aria-invalid", "false");
  return true;
}

nameInput.addEventListener("blur", () => {
  const nameRegExp = i18next.language === "ru"
    ? nameRegExpRu
    : nameRegExpEn;

  validateField(nameInput, nameRegExp);
});

emailInput.addEventListener("blur", () => {
  validateField(emailInput, emailRegExp);
});

myForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const nameRegExp = i18next.language === "ru"
  ? nameRegExpRu
  : nameRegExpEn;

const isNameValid = validateField(nameInput, nameRegExp);
  
  const isEmailValid = validateField(emailInput, emailRegExp);
  console.log("Текущий язык:", i18next.language);
console.log("Имя:", nameInput.value);
console.log("Почта:", emailInput.value);
console.log("Имя прошло проверку:", isNameValid);
console.log("Почта прошла проверку:", isEmailValid);

  if (!isNameValid || !isEmailValid) {
    alert(
      i18next.language === "ru"
        ? "Пожалуйста,исправьте ошибки в полях!"
        : "Please correct the errors in the fields!"
    );

    return;
  }

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();

  const checkboxChecked = document.getElementById("subscribe").checked;

  const isRussian = i18next.language === "ru";

  const checkboxText = checkboxChecked
    ? (isRussian ? "Да" : "Yes")
    : (isRussian ? "Нет" : "No");

  const nameLabel = isRussian ? "Имя" : "Name";
  const emailLabel = isRussian ? "Почта" : "Email";
  const agreeLabel = isRussian ? "Согласие" : "Agreement";

  resultList.replaceChildren();

  const results = [
    [nameLabel, nameValue],
    [emailLabel, emailValue],
    [agreeLabel, checkboxText]
  ];

  results.forEach(([label, value]) => {
    const li = document.createElement("li");
    const strong = document.createElement("strong");

    strong.textContent = label + ": ";

    li.append(strong, document.createTextNode(value));
    resultList.appendChild(li);
  });
});
