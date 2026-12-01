const lots = {
    "LT-0231": {
        code: "LT-0231",
        product: "Café Pergamino",
        producer: "Juan Diego Cristancho",
        quantity: "40 kg",
        location: "Vereda El Mirador",
        date: "2026-11-28",
        stage: "Cosecha",
        stages: ["Siembra", "Cosecha", "Procesamiento"]
    },
    "LT-0232": {
        code: "LT-0232",
        product: "Cacao",
        producer: "Maria Torres Gomez",
        quantity: "65 kg",
        location: "Municipio de Aguachica",
        date: "2026-11-30",
        stage: "Procesamiento",
        stages: ["Siembra", "Cosecha", "Procesamiento"]
    },
    "LT-0233": {
        code: "LT-0233",
        product: "Maíz",
        producer: "Carlos Perez Diaz",
        quantity: "120 kg",
        location: "Finca La Esperanza",
        date: "2026-12-01",
        stage: "Empaque",
        stages: ["Siembra", "Cosecha", "Procesamiento", "Empaque"]
    }
};

const form = document.querySelector("#consultation-form");
const input = document.querySelector("#lot-search");
const result = document.querySelector("#consultation-result");
const clearButton = document.querySelector("#clear-search");

function renderLot(lot) {
    const stageItems = lot.stages.map((stage) => {
        const completed = lot.stages.indexOf(lot.stage) >= lot.stages.indexOf(stage);
        return `<li class="trace-timeline__item ${completed ? "trace-timeline__item--active" : ""}"><span class="trace-timeline__dot"></span><span>${stage}</span></li>`;
    }).join("");

    result.innerHTML = `
        <article class="consultation-result__card">
            <header class="consultation-result__header">
                <div>
                    <span class="consultation-result__code">${lot.code}</span>
                    <h2 class="consultation-result__name">${lot.product}</h2>
                </div>
                <span class="consultation-result__status">${lot.stage}</span>
            </header>

            <dl class="consultation-result__details">
                <div><dt>Productor</dt><dd>${lot.producer}</dd></div>
                <div><dt>Cantidad</dt><dd>${lot.quantity}</dd></div>
                <div><dt>Ubicación</dt><dd>${lot.location}</dd></div>
                <div><dt>Fecha</dt><dd>${lot.date}</dd></div>
            </dl>

            <div class="trace-timeline">
                <strong class="trace-timeline__title">Trazabilidad del lote</strong>
                <ol class="trace-timeline__list">${stageItems}</ol>
            </div>
        </article>`;
}

function renderEmpty(message) {
    result.innerHTML = `
        <div class="consultation-result__empty consultation-result__empty--error">
            <span class="consultation-result__icon">!</span>
            <strong>Lote no encontrado</strong>
            <p>${message}</p>
        </div>`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const code = input.value.trim().toUpperCase();

    if (!code) {
        renderEmpty("Escribe un código de lote para realizar la búsqueda.");
        input.focus();
        return;
    }

    const lot = lots[code];
    lot ? renderLot(lot) : renderEmpty(`No existe un lote registrado con el código ${code}.`);
});

input.addEventListener("input", () => {
    clearButton.hidden = input.value.length === 0;
    const code = input.value.trim().toUpperCase();
    if (lots[code]) renderLot(lots[code]);
});

clearButton.addEventListener("click", () => {
    input.value = "";
    clearButton.hidden = true;
    result.innerHTML = `
        <div class="consultation-result__empty">
            <span class="consultation-result__icon">⌕</span>
            <strong>Consulta la trazabilidad de un lote</strong>
            <p>Ingresa un código existente para ver su información.</p>
        </div>`;
    input.focus();
});
