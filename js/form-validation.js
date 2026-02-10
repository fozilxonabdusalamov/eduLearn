;(function () {
  var form = document.getElementById("register-form");
  if (!form) {
    return;
  }

  var fields = [
    {
      id: "fullName",
      errorId: "fullNameError",
      wrapperId: "field-fullName",
      validate: function (value) {
        if (!value || value.trim().length < 3) {
          return "Ism kamida 3 ta belgidan iborat bo'lishi kerak.";
        }
        return "";
      }
    },
    {
      id: "email",
      errorId: "emailError",
      wrapperId: "field-email",
      validate: function (value) {
        if (!value) {
          return "Email maydoni to'ldirilishi shart.";
        }
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
          return "To'g'ri email manzilini kiriting.";
        }
        return "";
      }
    },
    {
      id: "phone",
      errorId: "phoneError",
      wrapperId: "field-phone",
      validate: function (value) {
        if (!value) {
          return "Telefon raqami maydoni to'ldirilishi shart.";
        }
        var digits = value.replace(/\D/g, "");
        if (digits.length < 7) {
          return "Telefon raqamini to'g'ri formatda kiriting.";
        }
        return "";
      }
    },
    {
      id: "course",
      errorId: "courseError",
      wrapperId: "field-course",
      validate: function (value) {
        if (!value) {
          return "Kursni tanlang.";
        }
        return "";
      }
    },
    {
      id: "studyMode",
      errorId: "studyModeError",
      wrapperId: "field-studyMode",
      validate: function (value) {
        if (!value) {
          return "O'qish formatini tanlang.";
        }
        return "";
      }
    },
    {
      id: "terms",
      errorId: "termsError",
      wrapperId: "field-terms",
      validate: function (_, element) {
        if (!element.checked) {
          return "Shartlar va maxfiylik siyosatiga rozilik berishingiz kerak.";
        }
        return "";
      }
    }
  ];

  var formSuccess = document.getElementById("formSuccess");

  function setFieldError(config, message) {
    var input = document.getElementById(config.id);
    var errorElement = document.getElementById(config.errorId);
    var wrapper = document.getElementById(config.wrapperId);

    if (!input || !errorElement || !wrapper) {
      return;
    }

    if (message) {
      input.setAttribute("aria-invalid", "true");
      wrapper.classList.add("is-invalid");
      errorElement.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      wrapper.classList.remove("is-invalid");
      errorElement.textContent = "";
    }
  }

  function validateField(config) {
    var input = document.getElementById(config.id);
    if (!input) {
      return true;
    }

    var value = input.type === "checkbox" ? input.checked : input.value;
    var message = config.validate(value, input);
    setFieldError(config, message);
    return message === "";
  }

  function validateAll() {
    var allValid = true;
    fields.forEach(function (config) {
      var valid = validateField(config);
      if (!valid) {
        allValid = false;
      }
    });
    return allValid;
  }

  fields.forEach(function (config) {
    var input = document.getElementById(config.id);
    if (!input) {
      return;
    }

    var eventName = input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "input";

    input.addEventListener(eventName, function () {
      validateField(config);
    });

    input.addEventListener("blur", function () {
      validateField(config);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (formSuccess) {
      formSuccess.textContent = "";
    }

    var isValid = validateAll();
    if (!isValid) {
      if (window.showFeedback) {
        window.showFeedback("Iltimos, belgilangan xatolarni to'g'rilang.", "error");
      }
      return;
    }

    form.reset();
    fields.forEach(function (config) {
      setFieldError(config, "");
    });

    if (formSuccess) {
      formSuccess.textContent = "Arizangiz muvaffaqiyatli yuborildi. Tez orada siz bilan bog'lanamiz.";
    }

    if (window.showFeedback) {
      window.showFeedback("Ro'yxatdan o'tish muvaffaqiyatli yakunlandi.", "success");
    }
  });
})();
