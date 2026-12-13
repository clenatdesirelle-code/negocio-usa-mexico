document.querySelectorAll("[data-enquiry-form]").forEach((form) => {
  const status = form.querySelector("[data-form-status]");
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.removeAttribute("data-state");
    submitButton.disabled = true;

    try {
      const response = await fetch(form.dataset.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });

      if (!response.ok) {
        throw new Error(`Enquiry request failed with status ${response.status}`);
      }

      status.textContent = form.elements.language.value === "es"
        ? "Gracias. Hemos recibido tu consulta."
        : "Thank you. Your enquiry has been received.";
      form.reset();
    } catch (error) {
      console.error("Could not submit the enquiry.", error);
      status.dataset.state = "error";
      status.textContent = form.elements.language.value === "es"
        ? "No se pudo enviar. Inténtalo de nuevo o escríbenos por correo electrónico."
        : "We could not send your enquiry. Please try again or email us.";
    } finally {
      submitButton.disabled = false;
    }
  });
});
