// 1. SELEÇÃO DE ELEMENTOS (IDs ajustados de acordo com seu HTML)
const openGeneratePasswordBtn = document.querySelector("#open-generate-password"); // O span "Clique aqui"
const generatePasswordContainer = document.querySelector("#generate-password");   // A caixinha da senha
const passwordHeading = document.querySelector("#generate-password h4");           // A tag <h4> onde a senha entra

// 2. FUNÇÕES GERADORAS
const getLetterLowerCase = () => {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
};

const getLetterUpperCase = () => {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
};

const getNumber = () => {
  return Math.floor(Math.random() * 10).toString();
};

const getSymbol = () => {
  const symbols = ".,;:!?''~^+=-*/=<>%()[]{}@#$&_\\|§°ªº¢£¹²³€";
  return symbols[Math.floor(Math.random() * symbols.length)];
};

// 3. FUNÇÃO PRINCIPAL DE GERAR SENHA
const generatePassword = (getLetterLowerCase, getLetterUpperCase, getNumber, getSymbol) => {
  let password = "";
  const passwordLength = 10;

  const generators = [
    getLetterLowerCase,
    getLetterUpperCase,
    getNumber,
    getSymbol
  ];

  for (let i = 0; i < passwordLength; i += 4) {
    generators.forEach(() => {
      // Correção do Math.random()
      const randomValue = generators[Math.floor(Math.random() * generators.length)]();
      password += randomValue;
    });
  }

  password = password.slice(0, passwordLength);

  // Insere a senha dentro da tag <h4> no HTML
  passwordHeading.innerText = password;

  // Exibe a caixinha na tela
  generatePasswordContainer.classList.remove("hide");
  generatePasswordContainer.style.display = "block";
};

// 4. EVENTO DE CLIQUE (No span "Clique aqui")
openGeneratePasswordBtn.addEventListener("click", (e) => {
  e.preventDefault(); // Evita recarregar o formulário

  generatePassword(
    getLetterLowerCase,
    getLetterUpperCase,
    getNumber,
    getSymbol
  );
});