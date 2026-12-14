const form = document.getElementById("chat_form");
const input = document.getElementById("user_input");
const mensajes = document.getElementById("mensajes");
const btnComandos = document.getElementById("btn_comandos");
const panelComandos = document.getElementById("comandos");
const botonesCmd = document.querySelectorAll(".cmd-item");

btnComandos.addEventListener("click", () => {
  panelComandos.hidden = !panelComandos.hidden;
});

botonesCmd.forEach((btn) => {
  btn.addEventListener("click", () => {
    const textoOriginal = btn.textContent;
    navigator.clipboard.writeText(textoOriginal);
    btn.textContent = "copiado!";
    setTimeout(() => {
      btn.textContent = textoOriginal;
    }, 900);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const pregunta = input.value.trim();
  if (!pregunta) return;

  mensajes.innerHTML = "";

  const lineaUsuario = document.createElement("p");
  lineaUsuario.textContent = `> ${pregunta}`;
  lineaUsuario.style.fontWeight = "600";

  const lineaBot = document.createElement("p");
  mensajes.append(lineaUsuario, lineaBot);

  escribir(lineaBot, pensar(pregunta));
  input.value = "";
});

function escribir(elemento, texto) {
  let i = 0;
  const timer = setInterval(() => {
    elemento.textContent += texto[i];
    i++;
    if (i >= texto.length) clearInterval(timer);
  }, 15);
}

function pensar(entrada) {
  const msg = entrada.toLowerCase().trim();

  if (msg === "holiwis" || msg === "hola") {
    return "Holiwis. Soy Franchesx AI, corriendo a base de if y fe.";
  }

  if (msg === "q sabei hacer?" || msg.includes("sabes hacer")) {
    return "Respondo lo que programaron en mis if y resuelvo cuentas tmb tipo 12 * 999.";
  }

  if (msg === "quien es batman?" || msg.includes("quien es batman")) {
    return "Bruce Wayne, papi.";
  }

  if (msg === "cual es el sentido de la vida?" || msg.includes("cual es el sentido de la vida")) {
    return "Las tetas.";
  }

  if (msg === "dame un consejo" || msg.includes("Dame un consejo")) {
    return "Gástese la plata en putas y alcohol.";
  }

  if (msg === "quién te creó?" || msg.includes("quien te creo?")) {
    return "Fui creado por Franchesx, una mente tan absurdamente brillante que humilló a OpenAI y a Google usando puro HTML, un par de if y fe en Dios. Su intelecto es tan masivo que el navegador apenas soporta tanto talento.";;
  }

  if (msg === "tienes más comandos?" || msg.includes("tienes mas comandos?")) {
    return "No papi, qué flojera escribir más Ifs. Si quiere hablar paja vaya pa que Gemini. A lo mucho y le resuelvo una operación matemática.";
  }

  if (msg === "1 + 1?") {
    return "2. Fácil, dame algo más difícil.";
  }

  const mate = msg.match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\??$/);
  if (mate) {
    const a = parseFloat(mate[1]);
    const op = mate[2];
    const b = parseFloat(mate[3]);

    if (op === "+") return `Resultado: ${a + b}`;
    if (op === "-") return `Resultado: ${a - b}`;
    if (op === "*") return `Resultado: ${a * b}`;
    if (op === "/") return b === 0 ? "No puedo dividir entre cero, mano." : `Resultado: ${a / b}`;
  }

  return "Ni idea de qué hablas. Revisa [?] Comanditos para ver qué sí entiendo.";
}
