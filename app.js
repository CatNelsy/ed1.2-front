const API_URL = "https://ed1-2-backend.onrender.com/api/conjuntos/operaciones";
//const API_URL = "http://127.0.0.1:5000/api/conjuntos/operaciones";

const setAInput = document.getElementById("setA");
const setBInput = document.getElementById("setB");
const btnCalcular = document.getElementById("btnCalcular");
const btnLimpiar = document.getElementById("btnLimpiar");
const resultados = document.getElementById("resultados");
const estadoInicial = document.getElementById("estadoInicial");
const errorEl = document.getElementById("error");

const separarElementos = (valor) =>
  valor
    .replace(/[{}]/g, " ")
    .split(/[\s,;]+/)
    .map((v) => v.trim())
    .filter((v) => v !== "");

const formatoConjunto = (arr) => `{ ${arr.join(", ")} }`;

const crearValor = (valor) => {
  if (typeof valor === "boolean") {
    const clase = valor ? "bool-true" : "bool-false";
    return `<span class="${clase}">${valor ? "Verdadero" : "Falso"}</span>`;
  }
  return String(valor);
};

const limpiarVista = () => {
  errorEl.textContent = "";
  resultados.innerHTML = "";
  estadoInicial.style.display = "block";
};

const pintarResultados = (data) => {
  const filas = [
    ["A", formatoConjunto(data.A)],
    ["B", formatoConjunto(data.B)],
    ["A union B", formatoConjunto(data.union)],
    ["A interseccion B", formatoConjunto(data.interseccion)],
    ["A - B", formatoConjunto(data.diferencia_A_B)],
    ["B - A", formatoConjunto(data.diferencia_B_A)],
    ["A diferencia simetrica B", formatoConjunto(data.diferencia_simetrica)],
    ["A subconjunto de B", data.A_subconjunto_B],
    ["B subconjunto de A", data.B_subconjunto_A],
    ["A superconjunto de B", data.A_superconjunto_B],
    ["B superconjunto de A", data.B_superconjunto_A],
  ];

  estadoInicial.style.display = "none";
  resultados.innerHTML = `
    <div class="results-grid">
      ${filas
        .map(
          ([titulo, valor]) => `
          <article class="result-item">
            <strong>${titulo}</strong>
            <p>${crearValor(valor)}</p>
          </article>
        `
        )
        .join("")}
    </div>
  `;
};

btnCalcular.addEventListener("click", async () => {
  limpiarVista();
  const A = separarElementos(setAInput.value);
  const B = separarElementos(setBInput.value);

  if (A.length === 0 && B.length === 0) {
    errorEl.textContent = "Ingresa al menos un elemento en A o B.";
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ A, B }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "No se pudo calcular.");
    }
    pintarResultados(data);
  } catch (error) {
    errorEl.textContent = error.message;
  }
});

btnLimpiar.addEventListener("click", () => {
  setAInput.value = "";
  setBInput.value = "";
  limpiarVista();
});
