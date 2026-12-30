/*****método scroll*****/
function scrollArriba() {
  document.addEventListener("click", (e) => {
    if (e.target.closest(".btn-behavior")) {
      window.scrollTo({
        top: 0
      });
    }
  });
}
/**** métodos del formulario******/
function contactFormValidation() {
  const d = document;
  const $input = d.querySelectorAll(".contact-form [required]");
  const $form = document.querySelector(".contact-form");

  $input.forEach((input) => {
    const $span = d.createElement("span");

    $span.id = input.name;

    $span.textContent = input.title;

    input.insertAdjacentElement("afterend", $span);

    $span.classList.add("contact-error", "none");
  });

  d.addEventListener("keyup", (e) => {
    if (e.target.matches(".contact-form [required]")) {
      const $input = e.target,
        pattern = $input.pattern || $input.dataset.pattern;

      const expReg = new RegExp(pattern);

      console.log(pattern);

      if (pattern && $input.value !== "") {
        return !expReg.exec($input.value)
          ? d.getElementById($input.name).classList.add("isActive")
          : d.getElementById($input.name).classList.remove("isActive");
      }

      if (!pattern) {
        return $input.value === ""
          ? d.getElementById($input.name).classList.add("isActive")
          : d.getElementById($input.name).classList.remove("isActive");
      }
    }
  });

  d.addEventListener("submit", async (e) => {
    if (e.target !== $form) return;
    e.preventDefault();

    const loader = d.querySelector(".contact-form-loader");
    const box = d.querySelector(".contact-form-response");
    const msg = box.querySelector("p");
    loader.classList.remove("none");

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/osvanybreffbuzon@gmail.com",
        { method: "POST", headers: { Accept: "application/json" }, body: new FormData($form) }
      );
      const data = await res.json();
      if (!res.ok || String(data.success) !== "true") throw new Error();
      
      else 
        msg.textContent = "Los datos han sido enviados";
 
 } catch {
      msg.textContent = "No se pudo enviar. Inténtalo otra vez.";
    } finally {
      $form.reset();
      loader.classList.add("none");
      box.classList.remove("none");
      setTimeout(() => box.classList.add("none"), 5000);
    }
  });
}
contactFormValidation();
scrollArriba();
// cerrar el menú en el móvil al tocar un enlace
document.querySelectorAll('.navbar-nav a:not(.dropdown-toggle)').forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector(".navbar-collapse.show");
    if (menu) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});
