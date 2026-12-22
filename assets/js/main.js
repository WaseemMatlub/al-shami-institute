(function () {
  "use strict";
  var S = window.SITE || {}, AR = document.documentElement.lang === "ar", UP = AR ? "../" : "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var TR = {
    "Close": "إِغْلَاق", "Menu": "القَائِمَة", "1 hour": "سَاعَةٌ وَاحِدَة", "Live now": "مُبَاشِرٌ الآن", "Live class": "دَرْسٌ مُبَاشِر", "Join the class": "انْضَمَّ إِلَى الدَّرْس",
    "No class is live right now": "لَا يُوجَدُ دَرْسٌ مُبَاشِرٌ الآن",
    "The next live lesson will play here. Until then, see how Sidi Omar teaches.": "سَيُعْرَضُ الدَّرْسُ المُبَاشِرُ القَادِمُ هُنَا. وَحَتَّى ذَلِكَ الحِينِ، شَاهِدْ كَيْفَ يُدَرِّسُ سَيِّدِي عُمَر.",
    "Watch a class": "شَاهِدْ دَرْسًا",
    "Qur'an": "القُرْآنُ الكَرِيم", "Tajweed": "التَّجْوِيد", "Fusha Arabic": "العَرَبِيَّةُ الفُصْحَى", "Aqeedah": "العَقِيدَة", "Hanafi Fiqh": "الفِقْهُ الحَنَفِيّ", "Seerah": "السِّيرَةُ النَّبَوِيَّة", "Akhlaq": "الأَخْلَاق", "Maqamat & Nasheed": "المَقَامَاتُ وَالإِنْشَاد", "Daf": "الدُّفّ",
    "All subjects": "جَمِيعُ المَوَادّ", "No lessons match. Try another subject or word.": "لَا تُوجَدُ دُرُوسٌ مُطَابِقَة. جَرِّبْ مَادَّةً أَوْ كَلِمَةً أُخْرَى.",
    "Choose at least one subject.": "اخْتَرْ مَادَّةً وَاحِدَةً عَلَى الأَقَلّ.", "Enter your name.": "اكْتُبِ اسْمَك.",
    "WhatsApp has opened with your enquiry. Press send there to finish.": "فُتِحَ وَاتْسَاب وَفِيهِ اسْتِفْسَارُك. اضْغَطْ «إِرْسَال» هُنَاكَ لِإِتْمَامِه.",
    "Your email app has opened with your enquiry. Press send there to finish.": "فُتِحَ تَطْبِيقُ البَرِيدِ وَفِيهِ اسْتِفْسَارُك. اضْغَطْ «إِرْسَال» هُنَاكَ لِإِتْمَامِه.",
    "Not opening? Use this link:": "لَمْ يُفْتَحْ؟ اسْتَخْدِمْ هَذَا الرَّابِط:",
    "Class enquiry": "اسْتِفْسَارٌ عَنِ الدُّرُوس", "Assalamu alaykum, I would like to enrol at Al Shami Institute.": "السَّلَامُ عَلَيْكُمْ، أَوَدُّ التَّسْجِيلَ فِي مَعْهَدِ الشَّامِيّ.",
    "Assalamu alaykum, I have a question about classes at Al Shami Institute.": "السَّلَامُ عَلَيْكُمْ، لَدَيَّ سُؤَالٌ عَنِ الدُّرُوسِ فِي مَعْهَدِ الشَّامِيّ."
  };
  function t(x) { return AR && TR[x] || x; }
  function loc(o, k) { return AR && o[k + "Ar"] || t(o[k] || ""); }
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function asset(u) { return !u || /^https?:/.test(u) ? u : UP + u; }

  /* Menu */
  var btn = $(".nav-toggle"), nav = $("#site-nav");
  function menu(open) { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); btn.textContent = t(open ? "Close" : "Menu"); }
  btn.addEventListener("click", function () { menu(!nav.classList.contains("open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); btn.focus(); } });

  /* Contact links, from config.js */
  function wa(text) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text); }
  var urls = { whatsapp: S.whatsapp && wa(t("Assalamu alaykum, I have a question about classes at Al Shami Institute.")), email: S.email && "mailto:" + S.email, instagram: S.instagram, youtube: S.youtube };
  $$("[data-link]").forEach(function (a) {
    var u = urls[a.getAttribute("data-link")];
    if (u) { a.href = u; if (/^https/.test(u)) { a.target = "_blank"; a.rel = "noopener"; } }
    else (a.closest("[data-hide-if-empty]") || a).hidden = true;
  });
  $$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* Weekly classes */
  var sched = window.SCHEDULE || [];
  $$("[data-schedule]").forEach(function (box) {
    box.innerHTML = '<table class="week"><tbody>' + sched.map(function (r) {
      return '<tr><th scope="row">' + esc(loc(r, "day")) + "</th><td><strong>" + esc(loc(r, "course")) + '</strong><span class="note">' + esc(loc(r, "note")) + "</span></td><td>" + (r.time ? esc(r.time) + ", " : "") + t("1 hour") + "</td></tr>";
    }).join("") + "</tbody></table>";
  });
  if (!sched.length) $$("[data-hide-if-no-schedule]").forEach(function (e) { e.hidden = true; });

  /* Courses: mark the course being read */
  var sub = $("[data-subnav]");
  if (sub && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) $$("a", sub).forEach(function (a) { if (a.hash === "#" + e.target.id) a.classList.remove("active"); });
        if (e.isIntersecting) $$("a", sub).forEach(function (a) {
          var on = a.hash === "#" + e.target.id; a.classList.toggle("active", on);
          if (on) sub.scrollLeft += a.getBoundingClientRect().left - sub.getBoundingClientRect().left - 20;
        });
      });
    }, { rootMargin: "-30% 0px -65% 0px" });
    $$(".course").forEach(function (c) { io.observe(c); });
  }

  /* Live */
  var live = $("[data-live]");
  if (live) {
    var L = S.live || {};
    if (L.isLive && (L.youtubeChannelId || L.meetingUrl)) {
      live.innerHTML = '<div class="stage"><span class="on">' + t("Live now") + "</span>" + (L.nowTeaching ? "<h2>" + esc(L.nowTeaching) + "</h2>" : "") +
        (L.youtubeChannelId ? '<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/live_stream?channel=' + encodeURIComponent(L.youtubeChannelId) + '" title="' + t("Live class") + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>' : "") +
        (L.meetingUrl ? '<div class="actions"><a class="btn white" target="_blank" rel="noopener" href="' + esc(L.meetingUrl) + '">' + esc(AR ? t("Join the class") : L.meetingLabel || "Join the class") + "</a></div>" : "") + "</div>";
    } else {
      live.innerHTML = '<div class="stage"><h2>' + t("No class is live right now") + "</h2><p>" + t("The next live lesson will play here. Until then, see how Sidi Omar teaches.") + '</p><div class="actions"><a class="btn white" href="recordings.html">' + t("Watch a class") + "</a></div></div>";
    }
  }

  /* Recordings: search and filter appear once there are more than six lessons */
  var grid = $("[data-recordings]");
  if (grid) {
    var recs = window.RECORDINGS || [], sel = $("[data-filter]"), box = $("[data-search]");
    var names = { quran: "Qur'an", tajweed: "Tajweed", arabic: "Fusha Arabic", aqeedah: "Aqeedah", fiqh: "Hanafi Fiqh", seerah: "Seerah", akhlaq: "Akhlaq", nasheed: "Maqamat & Nasheed", daf: "Daf" };
    $("[data-tools]").hidden = recs.length <= 6;
    grid.classList.toggle("one", recs.length === 1);
    sel.innerHTML = '<option value="">' + t("All subjects") + "</option>" + Object.keys(names).filter(function (k) { return recs.some(function (r) { return r.subject === k; }); }).map(function (k) { return '<option value="' + k + '">' + esc(t(names[k])) + "</option>"; }).join("");
    var render = function () {
      var q = box.value.trim().toLowerCase();
      grid.innerHTML = recs.map(function (r, i) {
        var title = loc(r, "title"), desc = loc(r, "description");
        if (sel.value && r.subject !== sel.value || q && (title + " " + desc).toLowerCase().indexOf(q) < 0) return "";
        var pic = r.poster ? asset(r.poster) : r.youtubeId ? "https://i.ytimg.com/vi/" + encodeURIComponent(r.youtubeId) + "/hqdefault.jpg" : asset("assets/img/class-poster.webp");
        return '<button class="rec" type="button" data-i="' + i + '"><span class="pic"><img loading="lazy" src="' + esc(pic) + '" alt=""><span class="play"></span></span><h3>' + esc(title) + "</h3><p>" + esc(desc) + '</p><p class="small">' + [t(names[r.subject]), r.duration].filter(Boolean).map(esc).join(", ") + "</p></button>";
      }).join("") || "<p>" + t("No lessons match. Try another subject or word.") + "</p>";
    };
    sel.addEventListener("change", render); box.addEventListener("input", render); render();
    var dlg = $("[data-player]"), body = $(".body", dlg);
    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".rec"); if (!b) return;
      var r = recs[b.getAttribute("data-i")];
      $("h3", dlg).textContent = loc(r, "title");
      body.innerHTML = r.youtubeId ? '<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(r.youtubeId) + '?autoplay=1&rel=0" title="' + esc(r.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>'
        : '<video controls autoplay playsinline src="' + esc(asset(r.src)) + '"></video>';
      dlg.showModal();
    });
    $("button", dlg).addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { body.innerHTML = ""; });
  }

  /* Enrolment form: writes the message, then opens WhatsApp or email */
  var form = $("[data-enquiry]");
  if (form) {
    var P = new URLSearchParams(location.search), boxes = $$("[name=courses]", form);
    boxes.forEach(function (c) { c.checked = c.value === P.get("course"); });
    if (P.get("plan")) form.plan.value = P.get("plan");
    if (form.plan.selectedIndex < 0) form.plan.value = "";
    var fail = function (id, msg) { var e = $("#e-" + id); e.textContent = msg ? t(msg) : ""; e.hidden = !msg; return !!msg; };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var picked = boxes.filter(function (c) { return c.checked; });
      var noName = fail("name", form.name.value.trim() ? "" : "Enter your name."), noCourse = fail("courses", picked.length ? "" : "Choose at least one subject.");
      var nameBox = $("#name"); nameBox.setAttribute("aria-invalid", noName);
      if (noCourse) return boxes[0].focus();
      if (noName) return nameBox.focus();
      var line = function (label, v) { return v ? label + " " + v : ""; }, q = function (id) { return $("label[for=" + id + "]").firstChild.textContent.trim(); }, opt = function (n) { return form[n].options[form[n].selectedIndex].text; };
      var text = [t("Assalamu alaykum, I would like to enrol at Al Shami Institute."), "",
        line(q("name") + ":", nameBox.value.trim()), line($("legend", form).textContent, picked.map(function (c) { return c.parentNode.textContent.trim(); }).join(", ")),
        line(q("plan"), opt("plan")), line(q("mode"), opt("mode")), line(q("who"), opt("who")), line(q("message"), form.message.value.trim())].filter(function (x, i) { return x || i === 1; }).join("\n");
      var mail = e.submitter && e.submitter.value === "email";
      var url = mail ? "mailto:" + S.email + "?subject=" + encodeURIComponent(t("Class enquiry")) + "&body=" + encodeURIComponent(text.replace(/\n/g, "\r\n")) : wa(text);
      if (mail) location.href = url; else window.open(url, "_blank", "noopener");
      var done = $(".done", form); done.hidden = false;
      done.innerHTML = t(mail ? "Your email app has opened with your enquiry. Press send there to finish." : "WhatsApp has opened with your enquiry. Press send there to finish.") + " " + t("Not opening? Use this link:") + ' <a target="_blank" rel="noopener" href="' + esc(url) + '">' + (mail ? esc(S.email) : "WhatsApp") + "</a>";
    });
  }

  /* Class video: silent, plays only while on screen */
  $$("[data-clip]").forEach(function (v) {
    v.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { v.controls = true; return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var p = v.play(); if (p) p.catch(function () { v.controls = true; }); } else v.pause(); }); }, { threshold: .4 }).observe(v);
  });
})();
