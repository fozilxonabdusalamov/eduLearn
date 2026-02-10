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
