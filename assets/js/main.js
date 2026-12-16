(function () {
  "use strict";
  var S = window.SITE || {};
  var svg = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var ICON = {
    clock: svg('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    live: svg('<circle cx="12" cy="12" r="2.5"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19A10 10 0 0 1 5 5"/>'),
    play: svg('<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>')
  };
  var header = document.querySelector(".site-header");
  if (header) { var onS = function () { header.classList.toggle("scrolled", window.scrollY > 8); }; onS(); window.addEventListener("scroll", onS, { passive: true }); }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var AR = document.documentElement.lang === "ar";
  var BASE = AR ? "../" : "";
  var TR = {
    "Close": "إِغْلَاق", "Menu": "القَائِمَة",
    "New timetable coming soon": "الجَدْوَلُ الجَدِيدُ قَرِيبًا",
    "Class times are being finalised. Send an enquiry and you will be told as soon as a place opens in the class you want.": "يَجْرِي الآنَ تَحْدِيدُ مَوَاعِيدِ الدُّرُوسِ. أَرْسِلِ اسْتِفْسَارًا وَسَنُعْلِمُكَ فَوْرَ تَوَفُّرِ مَكَانٍ فِي الدَّرْسِ الَّذِي تُرِيدُه.",
    "Reserve a place": "احْجِزْ مَكَانَك", "All times are UK time.": "جَمِيعُ الأَوْقَاتِ بِتَوْقِيتِ المَمْلَكَةِ المُتَّحِدَة.",
    "Day": "اليَوْم", "Time": "الوَقْت", "Class": "الدَّرْس", "Where": "المَكَان",
    "Live now": "مُبَاشِرٌ الآن", "Live class": "دَرْسٌ مُبَاشِر", "Now teaching:": "الدَّرْسُ الحَالِيّ:", "Join the class": "انْضَمَّ إِلَى الدَّرْس", "Offline": "غَيْرُ مُتَّصِل",
    "No class is live right now": "لَا يُوجَدُ دَرْسٌ مُبَاشِرٌ الآن",
    "When a lesson starts, the video and the link to join appear here. Check the timetable below, or catch up on past lessons.": "عِنْدَ بَدْءِ الدَّرْسِ يَظْهَرُ البَثُّ وَرَابِطُ الانْضِمَامِ هُنَا. اطَّلِعْ عَلَى الجَدْوَلِ أَدْنَاهُ، أَوْ تَابِعِ الدُّرُوسَ السَّابِقَة.",
    "Watch recordings": "شَاهِدِ التَّسْجِيلَات", "See timetable": "اعْرِضِ الجَدْوَل",
    "Qur'an": "القُرْآنُ الكَرِيم", "Tajweed": "التَّجْوِيد", "Fusha Arabic": "العَرَبِيَّةُ الفُصْحَى", "Aqeedah": "العَقِيدَة", "Hanafi Fiqh": "الفِقْهُ الحَنَفِيّ", "Seerah": "السِّيرَةُ النَّبَوِيَّة", "Akhlaq": "الأَخْلَاق", "Maqamat & Nasheed": "المَقَامَاتُ وَالإِنْشَاد", "Daf": "الدُّفّ",
    "All subjects": "جَمِيعُ المَوَادّ",
    "New lessons are added after each class. Try another subject, or join the next class live.": "تُضَافُ دُرُوسٌ جَدِيدَةٌ بَعْدَ كُلِّ دَرْسٍ. جَرِّبْ مَادَّةً أُخْرَى، أَوِ انْضَمَّ إِلَى الدَّرْسِ المُبَاشِرِ القَادِم.",
    "Go to live classes": "انْتَقِلْ إِلَى الدُّرُوسِ المُبَاشِرَة",
    "Choose at least one subject so the right class can be suggested.": "اخْتَرْ مَادَّةً وَاحِدَةً عَلَى الأَقَلِّ لِنَقْتَرِحَ عَلَيْكَ الدَّرْسَ المُنَاسِب.",
    "Enquiry sent. You will get a reply by email or WhatsApp, usually within two days.": "تَمَّ إِرْسَالُ اسْتِفْسَارِكَ. سَيَصِلُكَ الرَّدُّ عَبْرَ البَرِيدِ الإِلِكْتُرُونِيِّ أَوْ وَاتْسَاب، عَادَةً خِلَالَ يَوْمَيْن.",
    "The enquiry did not send. Check your connection and try again, or message on WhatsApp.": "لَمْ يُرْسَلِ الاسْتِفْسَارُ. تَحَقَّقْ مِنِ اتِّصَالِكَ وَحَاوِلْ مَرَّةً أُخْرَى، أَوْ رَاسِلْنَا عَبْرَ وَاتْسَاب.",
    "Your email app has opened with the enquiry filled in. Press send to finish.": "فُتِحَ تَطْبِيقُ البَرِيدِ وَفِيهِ اسْتِفْسَارُكَ جَاهِزًا. اضْغَطْ «إِرْسَال» لِإِتْمَامِه.",
    "Online enquiries are being set up. Please check back shortly.": "يَجْرِي إِعْدَادُ الاسْتِفْسَارَاتِ الإِلِكْتُرُونِيَّةِ. يُرْجَى المُحَاوَلَةُ لَاحِقًا."
  };
  function t(x) { return AR && TR[x] ? TR[x] : x; }
  function asset(u) { return u && !/^(https?:)?\/\//.test(u) && u.charAt(0) !== "/" ? BASE + u : u; }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  /* Mobile nav */
  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? t("Close") : t("Menu");
    });
  }

  /* Contact links filled from config; hide those not set */
  var links = {
    email: S.email ? "mailto:" + S.email : "",
    whatsapp: S.whatsapp ? "https://wa.me/" + S.whatsapp.replace(/\D/g, "") : "",
    instagram: S.instagram || "",
    youtube: S.youtube || ""
  };
  $$("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    if (links[k]) {
      a.href = links[k];
      if (k !== "email") { a.target = "_blank"; a.rel = "noopener"; }
      if (a.hasAttribute("data-show-value")) a.textContent = k === "email" ? S.email : a.textContent;
    } else {
      var hideEl = a.closest("[data-hide-if-empty]") || a;
      hideEl.hidden = true;
    }
  });

  /* Year */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Timetable */
  var sched = window.SCHEDULE || [];
  $$("[data-schedule]").forEach(function (box) {
    if (!sched.length) {
      box.innerHTML = '<div class="empty"><div class="ic">' + ICON.clock + '</div><h3>' + t("New timetable coming soon") + '</h3><p>' + t("Class times are being finalised. Send an enquiry and you will be told as soon as a place opens in the class you want.") + '</p><div class="actions"><a class="btn btn-primary" href="contact.html">' + t("Reserve a place") + '</a></div></div>';
      return;
    }
    var rows = sched.map(function (r) {
      return "<tr><td>" + esc(r.day) + "</td><td>" + esc(r.time) + "</td><td><strong>" + esc(r.course) + "</strong>" + (r.level ? "<br><span class='form-note'>" + esc(r.level) + "</span>" : "") + "</td><td class='mode'>" + esc(r.mode) + "</td></tr>";
    }).join("");
    box.innerHTML = '<div class="table-scroll"><table class="schedule"><caption class="form-note" style="caption-side:bottom;text-align:start;padding-top:.75rem">' + t("All times are UK time.") + '</caption><thead><tr><th scope="col">' + t("Day") + '</th><th scope="col">' + t("Time") + '</th><th scope="col">' + t("Class") + '</th><th scope="col">' + t("Where") + '</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
  });

  /* Hide sections that only make sense once a timetable exists */
  if (!sched.length) $$("[data-hide-if-no-schedule]").forEach(function (el) { el.hidden = true; });

  /* Courses page: highlight the course in view */
  var subnav = $("[data-subnav]");
  if (subnav && "IntersectionObserver" in window) {
    var links = $$("a", subnav);
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          var on = l.getAttribute("href") === "#" + e.target.id;
          l.classList.toggle("active", on);
          if (on && l.scrollIntoView) subnav.scrollTo({ left: l.offsetLeft - 16, behavior: "smooth" });
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$(".course").forEach(function (c) { io.observe(c); });
  }

  /* Live page */
  var live = $("[data-live]");
  if (live) {
    var L = S.live || {};
    var status = $("[data-live-status]");
    var html = "";
    if (L.isLive && (L.youtubeChannelId || L.meetingUrl)) {
      status.innerHTML = '<span class="dot on" aria-hidden="true"></span> ' + t("Live now");
      if (L.youtubeChannelId) {
        html += '<div class="aspect"><iframe src="https://www.youtube-nocookie.com/embed/live_stream?channel=' + encodeURIComponent(L.youtubeChannelId) + '" title="' + t("Live class") + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
      }
      if (L.nowTeaching) html += '<p style="margin-top:1rem"><strong>' + t("Now teaching:") + '</strong> ' + esc(L.nowTeaching) + "</p>";
      if (L.meetingUrl) html += '<div class="actions"><a class="btn btn-primary" target="_blank" rel="noopener" href="' + esc(L.meetingUrl) + '">' + esc(AR ? t("Join the class") : (L.meetingLabel || "Join the class")) + "</a></div>";
    } else {
      status.innerHTML = '<span class="dot" aria-hidden="true"></span> ' + t("Offline");
      html = '<div class="empty"><div class="ic">' + ICON.live + '</div><h3>' + t("No class is live right now") + '</h3><p>' + t("When a lesson starts, the video and the link to join appear here. Check the timetable below, or catch up on past lessons.") + '</p><div class="actions"><a class="btn btn-primary" href="recordings.html">' + t("Watch recordings") + '</a><a class="btn btn-ghost" href="#timetable">' + t("See timetable") + '</a></div></div>';
    }
    live.innerHTML = html;
  }

  /* Recordings library */
  var grid = $("[data-recordings]");
  if (grid) {
    var recs = (window.RECORDINGS || []).slice();
    var names = { quran: "Qur'an", tajweed: "Tajweed", arabic: "Fusha Arabic", aqeedah: "Aqeedah", fiqh: "Hanafi Fiqh", seerah: "Seerah", akhlaq: "Akhlaq", nasheed: "Maqamat & Nasheed", daf: "Daf" };
    Object.keys(names).forEach(function (k) { names[k] = t(names[k]); });
    var active = "all", q = "";
    var params = new URLSearchParams(location.search);
    if (params.get("subject") && names[params.get("subject")]) active = params.get("subject");

    var filters = $("[data-filters]");
    var subjects = ["all"].concat(Object.keys(names));
    filters.innerHTML = subjects.map(function (s) {
      return '<button type="button" data-f="' + s + '" aria-pressed="' + (s === active) + '">' + (s === "all" ? t("All subjects") : names[s]) + "</button>";
    }).join("");
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      active = b.getAttribute("data-f");
      $$("button", filters).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      render();
    });
    var search = $("[data-search]");
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); render(); });

    function thumb(r) {
      if (r.poster) return asset(r.poster);
      if (r.youtubeId) return "https://i.ytimg.com/vi/" + encodeURIComponent(r.youtubeId) + "/hqdefault.jpg";
      return asset("assets/img/class-poster.jpg");
    }
    function fmtDate(d) {
      try { return new Date(d + "T12:00:00").toLocaleDateString(AR ? "ar" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return d; }
    }
    function render() {
      var list = recs.filter(function (r) {
        if (active !== "all" && r.subject !== active) return false;
        if (q && (r.title + " " + (r.description || "")).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      if (!list.length) {
        grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><div class="ic">' + ICON.play + '</div><h3>' + (AR ? 'لَا تُوجَدُ دُرُوسٌ ' + (active === "all" ? "مُطَابِقَة" : "فِي " + esc(names[active])) + ' بَعْد' : 'No ' + esc(active === "all" ? "matching" : names[active]) + ' lessons yet') + '</h3><p>' + t("New lessons are added after each class. Try another subject, or join the next class live.") + '</p><div class="actions"><a class="btn btn-ghost" href="live.html">' + t("Go to live classes") + '</a></div></div>';
        return;
      }
      grid.innerHTML = list.map(function (r) {
        var i = recs.indexOf(r);
        return '<button class="rec" type="button" data-i="' + i + '"><div class="rec-thumb"><img loading="lazy" src="' + esc(thumb(r)) + '" alt=""><span class="play" aria-hidden="true"></span>' + (r.duration ? '<span class="len">' + esc(r.duration) + "</span>" : "") + '</div><h3>' + esc(r.title) + '</h3><div class="rec-meta">' + esc(names[r.subject] || "") + (r.date ? " · " + esc(fmtDate(r.date)) : "") + "</div>" + (r.description ? '<p class="rec-meta" style="margin-top:.35rem">' + esc(r.description) + "</p>" : "") + "</button>";
      }).join("");
    }
    render();

    var dlg = $("dialog.player"), body = $(".player-body", dlg), title = $(".player-bar h3", dlg);
    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".rec"); if (!b) return;
      var r = recs[+b.getAttribute("data-i")];
      title.textContent = r.title;
      if (r.youtubeId) {
        body.innerHTML = '<div class="aspect"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(r.youtubeId) + '?autoplay=1&rel=0" title="' + esc(r.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
      } else {
        body.innerHTML = '<video controls autoplay playsinline preload="metadata" poster="' + esc(asset(r.poster || "")) + '"><source src="' + esc(asset(r.src)) + '" type="video/mp4"></video>';
      }
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    });
    function closeDlg() { body.innerHTML = ""; if (dlg.open) dlg.close(); }
    $(".player-close", dlg).addEventListener("click", closeDlg);
    dlg.addEventListener("close", function () { body.innerHTML = ""; });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) closeDlg(); });
  }

  /* Enquiry form */
  var form = $("form[data-enquiry]");
  if (form) {
    var pre = new URLSearchParams(location.search).get("course");
    var prePlan = new URLSearchParams(location.search).get("plan");
    if (prePlan && form.plan) { form.plan.value = prePlan; }
    if (pre) $$('input[name="courses"]', form).forEach(function (c) { if (c.value.toLowerCase().indexOf(pre.toLowerCase()) === 0) c.checked = true; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var out = $(".form-status", form.parentNode);
      var fd = new FormData(form);
      var courses = fd.getAll("courses").join(", ");
      if (!courses) { out.textContent = t("Choose at least one subject so the right class can be suggested."); out.className = "form-status show"; return; }
      if (S.formspreeId) {
        fetch("https://formspree.io/f/" + encodeURIComponent(S.formspreeId), { method: "POST", body: fd, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error();
            form.reset();
            out.textContent = t("Enquiry sent. You will get a reply by email or WhatsApp, usually within two days.");
            out.className = "form-status show";
          })
          .catch(function () {
            out.textContent = t("The enquiry did not send. Check your connection and try again, or message on WhatsApp.");
            out.className = "form-status show";
          });
      } else if (S.email) {
        var bodyTxt = "Name: " + fd.get("name") + "\nEmail: " + fd.get("email") + "\nPhone: " + (fd.get("phone") || "") + "\nFor: " + fd.get("who") + "\nSubjects: " + courses + "\nOption: " + (form.plan ? form.plan.options[form.plan.selectedIndex].text : "") + "\nHow: " + fd.get("mode") + "\n\n" + (fd.get("message") || "");
        location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Class enquiry – " + courses) + "&body=" + encodeURIComponent(bodyTxt);
        out.textContent = t("Your email app has opened with the enquiry filled in. Press send to finish.");
        out.className = "form-status show";
      } else {
        out.textContent = t("Online enquiries are being set up. Please check back shortly.");
        out.className = "form-status show";
      }
    });
  }
})();

/* Class video: silent, starts from the beginning when it scrolls into view */
(function () {
  document.querySelectorAll(".autoplay-video video").forEach(function (v) {
    v.muted = true;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { v.controls = true; return; }
    var started = false;
    function play() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    if (!("IntersectionObserver" in window)) { play(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          if (!started) { started = true; v.preload = "auto"; try { v.currentTime = 0; } catch (x) {} }
          play();
        } else if (!v.paused) v.pause();
      });
    }, { threshold: 0.5 }).observe(v);
  });
})();
