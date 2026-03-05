const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("formStatus");
    const TO_EMAIL = "reginachaveztamayo@gmail.com";

    function enc(str){ return encodeURIComponent(str ?? ""); }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(form);

      const body =
`Hola Regina,

Mi nombre es: ${d.get("name")}

Mensaje:
${d.get("message")}`;

      window.location.href =
        `mailto:${TO_EMAIL}?subject=${enc(d.get("subject"))}&body=${enc(body)}`;
    });