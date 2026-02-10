;(function () {
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  var desktopBreakpoint = 832;

  function setExpanded(isExpanded) {
    if (!navToggle) {
      return;
    }
    navToggle.setAttribute("aria-expanded", String(Boolean(isExpanded)));
  }

  function closeMenu() {
    if (!siteNav) {
      return;
    }
    siteNav.classList.remove("is-open");
    setExpanded(false);
  }

  function toggleMenu() {
    if (!siteNav) {
      return;
    }
    var nextState = !siteNav.classList.contains("is-open");
    siteNav.classList.toggle("is-open", nextState);
    setExpanded(nextState);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      toggleMenu();
    });

    document.addEventListener("click", function (event) {
      if (window.innerWidth > desktopBreakpoint) {
        return;
      }

      var clickedInsideNav = siteNav.contains(event.target);
      var clickedToggle = navToggle.contains(event.target);
      if (!clickedInsideNav && !clickedToggle) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > desktopBreakpoint) {
        closeMenu();
      }
    });

    var navLinks = siteNav.querySelectorAll("a");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= desktopBreakpoint) {
          closeMenu();
        }
      });
    });
  }

  var currentFile = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".site-nav a");
  links.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === currentFile) {
      link.setAttribute("aria-current", "page");
    }
  });
})();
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
;(function () {
  var coursesUrl = "data/courses.json";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function courseCardTemplate(course) {
    return [
      '<article class="card course-card">',
      '<img class="course-image" src="' + escapeHtml(course.image) + '" alt="' + escapeHtml(course.title) + ' kurs rasmi" loading="lazy" width="640" height="360">',
      '<div class="course-content">',
      '<span class="badge">' + escapeHtml(course.category) + '</span>',
      '<h3>' + escapeHtml(course.title) + '</h3>',
      '<div class="course-meta">',
      '<span class="badge">' + escapeHtml(course.level) + '</span>',
      '<span class="badge">' + escapeHtml(course.duration) + '</span>',
      '<span class="badge">' + escapeHtml(course.mode) + '</span>',
      '</div>',
      '<p>' + escapeHtml(course.description) + '</p>',
      '<p class="muted">Boshlanish sanasi: ' + escapeHtml(course.startDate) + '</p>',
      '<p class="muted">Mentor: ' + escapeHtml(course.instructor.name) + '</p>',
      '<p class="price">' + escapeHtml(course.price) + '</p>',
      '<a class="btn btn-outline" href="course-details.html?id=' + encodeURIComponent(course.id) + '">Batafsil</a>',
      '</div>',
      '</article>'
    ].join("");
  }

  function populateCourseSelect(courses) {
    var select = document.getElementById("course");
    if (!select) {
      return;
    }

    var options = courses
      .map(function (course) {
        return '<option value="' + escapeHtml(course.id) + '">' + escapeHtml(course.title) + '</option>';
      })
      .join("");

    select.insertAdjacentHTML("beforeend", options);
  }

  function renderFeatured(courses) {
    var target = document.getElementById("featured-courses");
    if (!target) {
      return;
    }

    var featured = courses.slice(0, 3);
    if (!featured.length) {
      target.innerHTML = '<article class="card"><p class="muted">Hozircha kurs ma\'lumotlari mavjud emas.</p></article>';
      return;
    }

    target.innerHTML = featured.map(courseCardTemplate).join("");
  }

  function renderCoursesPage(courses) {
    var grid = document.getElementById("course-grid");
    var categoryFilter = document.getElementById("categoryFilter");
    var levelFilter = document.getElementById("levelFilter");
    var searchInput = document.getElementById("courseSearch");
    var courseCount = document.getElementById("courseCount");

    if (!grid || !categoryFilter || !levelFilter || !searchInput || !courseCount) {
      return;
    }

    var categories = [];
    courses.forEach(function (course) {
      if (!categories.includes(course.category)) {
        categories.push(course.category);
      }
    });

    categories.sort().forEach(function (category) {
      var option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    });

    function renderList() {
      var query = searchInput.value.trim().toLowerCase();
      var selectedCategory = categoryFilter.value;
      var selectedLevel = levelFilter.value;

      var filtered = courses.filter(function (course) {
        var matchesQuery = course.title.toLowerCase().includes(query);
        var matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
        var matchesLevel = selectedLevel === "all" || course.level === selectedLevel;
        return matchesQuery && matchesCategory && matchesLevel;
      });

      courseCount.textContent = filtered.length + " ta kurs topildi";

      if (!filtered.length) {
        grid.innerHTML = '<article class="card"><p class="muted">Siz tanlagan filter bo\'yicha kurs topilmadi.</p></article>';
        return;
      }

      grid.innerHTML = filtered.map(courseCardTemplate).join("");
    }

    [searchInput, categoryFilter, levelFilter].forEach(function (control) {
      control.addEventListener("input", renderList);
      control.addEventListener("change", renderList);
    });

    renderList();
  }

  function detailsTemplate(course) {
    return [
      '<article class="card details-main">',
      '<img class="course-image" src="' + escapeHtml(course.image) + '" alt="' + escapeHtml(course.title) + ' kurs rasmi" loading="lazy" width="640" height="360">',
      '<span class="badge">' + escapeHtml(course.category) + '</span>',
      '<h2>' + escapeHtml(course.title) + '</h2>',
      '<p>' + escapeHtml(course.description) + '</p>',
      '<ul class="details-meta">',
      '<li><strong>Daraja:</strong> ' + escapeHtml(course.level) + '</li>',
      '<li><strong>Davomiyligi:</strong> ' + escapeHtml(course.duration) + '</li>',
      '<li><strong>Boshlanish sanasi:</strong> ' + escapeHtml(course.startDate) + '</li>',
      '<li><strong>Jadval:</strong> ' + escapeHtml(course.schedule) + '</li>',
      '<li><strong>Format:</strong> ' + escapeHtml(course.mode) + '</li>',
      '<li><strong>Bo\'sh o\'rinlar:</strong> ' + escapeHtml(course.seats) + '</li>',
      '</ul>',
      '<p class="price">Kurs narxi: ' + escapeHtml(course.price) + '</p>',
      '</article>',
      '<aside class="card details-aside">',
      '<h3>Mentor haqida</h3>',
      '<img class="instructor-photo" src="' + escapeHtml(course.instructor.photo) + '" alt="' + escapeHtml(course.instructor.name) + ' portreti" loading="lazy" width="300" height="300">',
      '<p><strong>' + escapeHtml(course.instructor.name) + '</strong></p>',
      '<p class="muted">' + escapeHtml(course.instructor.role) + '</p>',
      '<p>' + escapeHtml(course.instructor.bio) + '</p>',
      '<a class="btn btn-primary" href="register.html">Ariza topshirish</a>',
      '</aside>'
    ].join("");
  }

  function renderCourseDetails(courses) {
    var container = document.getElementById("course-details-container");
    if (!container) {
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");

    if (!id) {
      container.innerHTML = [
        '<article class="card">',
        '<h3>Kurs tanlanmagan</h3>',
        '<p class="muted">Iltimos, kurslar sahifasidan kursni tanlab kiring.</p>',
        '</article>',
        '<aside class="card details-aside">',
        '<a class="btn btn-primary" href="courses.html">Kurslar ro\'yxatiga qaytish</a>',
        '</aside>'
      ].join("");
      return;
    }

    var course = courses.find(function (item) {
      return item.id === id;
    });

    if (!course) {
      container.innerHTML = [
        '<article class="card">',
        '<h3>Bunday kurs topilmadi</h3>',
        '<p class="muted">So\'ralgan kurs ID bazada mavjud emas.</p>',
        '</article>',
        '<aside class="card details-aside">',
        '<a class="btn btn-primary" href="courses.html">Kurslarni ko\'rish</a>',
        '</aside>'
      ].join("");
      return;
    }

    container.innerHTML = detailsTemplate(course);
    document.title = "EduLearn Academy | " + course.title;
  }

  function onDataLoaded(courses) {
    renderFeatured(courses);
    renderCoursesPage(courses);
    renderCourseDetails(courses);
    populateCourseSelect(courses);
  }

  fetch(coursesUrl)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Kurs ma'lumotlarini yuklab bo'lmadi");
      }
      return response.json();
    })
    .then(function (courses) {
      if (!Array.isArray(courses)) {
        throw new Error("Kurs ma'lumotlari noto'g'ri formatda");
      }
      onDataLoaded(courses);
    })
    .catch(function () {
      onDataLoaded([]);
      if (window.showFeedback) {
        window.showFeedback("Kurs ma'lumotlarini yuklashda xatolik yuz berdi.", "error");
      }
    });
})();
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
