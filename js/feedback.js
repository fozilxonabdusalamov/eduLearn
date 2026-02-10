;(function () {
  function ensureContainer() {
    var existing = document.querySelector(".feedback-container");
    if (existing) {
      return existing;
    }

    var container = document.createElement("div");
    container.className = "feedback-container";
    container.setAttribute("aria-live", "polite");
    container.setAttribute("aria-atomic", "true");
    document.body.appendChild(container);
    return container;
  }

  function showFeedback(message, type) {
    if (!message) {
      return;
    }

    var tone = type || "info";
    var container = ensureContainer();
    var item = document.createElement("div");
    item.className = "feedback-item " + tone;
    item.textContent = message;

    container.appendChild(item);

    window.setTimeout(function () {
      item.remove();
    }, 3200);
  }

  window.showFeedback = showFeedback;

  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        showFeedback("Iltimos, barcha majburiy maydonlarni to'ldiring.", "error");
        return;
      }

      contactForm.reset();
      showFeedback("Xabaringiz yuborildi. Tez orada javob beramiz.", "success");
    });
  }
})();
