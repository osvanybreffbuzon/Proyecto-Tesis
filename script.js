/*****método scroll*****/
function scroll() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(".btn-behavior *")) {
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
  $form = document.querySelector(".contact-form");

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

  d.addEventListener("submit", (e) => {
    if (e.target === $form) {
      e.preventDefault();

      $form.reset();

      d.querySelector(".contact-form-loader").classList.remove("none");

      setTimeout(() => {
        d.querySelector(".contact-form-loader").classList.add("none");

        d.querySelector(".contact-form-response").classList.remove("none");

        setTimeout(() => {
          d.querySelector(".contact-form-response").classList.add("none");
        }, 3000);
      }, 3000);
    }
  });
}
contactFormValidation();
scroll();