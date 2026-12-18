// Небольшие скрипты поверх Bootstrap: подсказки, всплывающее сообщение, проверка форм, быстрый просмотр
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));

const toastEl = document.getElementById("addedToast");
document.querySelectorAll("[data-add]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (toastEl) bootstrap.Toast.getOrCreateInstance(toastEl).show();
  });
});

const quick = document.getElementById("quickView");
if (quick) {
  quick.addEventListener("show.bs.modal", (event) => {
    const from = event.relatedTarget;
    quick.querySelector("#quickTitle").textContent = from.dataset.name;
    quick.querySelector("#quickPrice").textContent = from.dataset.price;
    quick.querySelector("#quickDesc").textContent = from.dataset.desc;
    const img = quick.querySelector("#quickImg");
    img.src = from.dataset.img;
    img.alt = from.dataset.name;
  });
}

document.querySelectorAll(".needs-validation").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;
    if (form.id === "orderForm") {
      bootstrap.Modal.getOrCreateInstance(document.getElementById("orderDone")).show();
    } else {
      const modal = form.closest(".modal");
      if (modal) bootstrap.Modal.getInstance(modal).hide();
    }
  });
});

const range = document.getElementById("priceMax");
if (range) {
  const out = document.getElementById("priceOut");
  range.addEventListener("input", () => {
    out.textContent = Number(range.value).toLocaleString("ru-RU");
  });
}
