const defaultLots = {
    "LT-0231": { product: "Café Pergamino", type: "Grano", stage: "Cosecha" },
    "LT-0232": { product: "Cacao", type: "Grano", stage: "Procesamiento" },
    "LT-0233": { product: "Maíz", type: "Grano", stage: "Empaque" }
};

const storedLots = JSON.parse(localStorage.getItem("agroLots") || "null");
const lots = storedLots ? { ...defaultLots, ...storedLots } : defaultLots;

const lotSelect = document.querySelector("#edition-lot");
const productInput = document.querySelector("#edition-product");
const typeSelect = document.querySelector("#edition-type");
const stageSelect = document.querySelector("#edition-stage");
const form = document.querySelector("#edition-form");
const feedback = document.querySelector("#edition-feedback");

function loadLot(code) {
    const lot = lots[code];
    if (!lot) return;

    productInput.value = lot.product;
    typeSelect.value = lot.type;
    stageSelect.value = lot.stage;
    feedback.textContent = "";
}

lotSelect.addEventListener("change", () => loadLot(lotSelect.value));

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const code = lotSelect.value;
    const previousLot = { ...lots[code] };

    lots[code] = {
        product: productInput.value.trim(),
        type: typeSelect.value,
        stage: stageSelect.value
    };

    localStorage.setItem("agroLots", JSON.stringify(lots));

    const changes = [];
    if (previousLot.product !== lots[code].product) changes.push("nombre");
    if (previousLot.type !== lots[code].type) changes.push("tipo");
    if (previousLot.stage !== lots[code].stage) changes.push("etapa");

    const edits = JSON.parse(localStorage.getItem("agroHistory") || "[]");
    edits.unshift({
        code,
        product: lots[code].product,
        type: lots[code].type,
        stage: lots[code].stage,
        changes,
        date: new Date().toLocaleDateString("es-CO", { day: "2-digit", month: "short", year: "numeric" })
    });
    localStorage.setItem("agroHistory", JSON.stringify(edits.slice(0, 10)));

    feedback.textContent = `Cambios guardados para el lote ${code}.`;
});

loadLot(lotSelect.value);
