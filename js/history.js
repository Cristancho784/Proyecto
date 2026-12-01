const timeline = document.querySelector("#history-timeline");
const edits = JSON.parse(localStorage.getItem("agroHistory") || "[]");

edits.forEach((edit) => {
    const changesText = edit.changes.length
        ? `Actualizado: ${edit.changes.join(", ")}`
        : "Registro actualizado";

    const article = document.createElement("article");
    article.className = "history-event history-event--updated";
    article.innerHTML = `
        <span class="history-event__marker"></span>
        <div class="history-event__content">
            <h2 class="history-event__title">${changesText}</h2>
            <p class="history-event__meta">${edit.date} · ${edit.code} · ${edit.product} · ${edit.type} · ${edit.stage}</p>
        </div>
        <span class="history-event__badge history-event__badge--updated">Editado</span>`;

    timeline.prepend(article);
});
