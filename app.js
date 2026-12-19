/* =========================================================================
   Noon Templates — storefront logic
   Renders the template grid from data.js, handles filtering, buy/notify
   behaviour, subscribe form and scroll reveals.
   ========================================================================= */

(function () {
  "use strict";

  var grid = document.getElementById("grid");
  var empty = document.getElementById("empty");
  var filterBar = document.getElementById("filters");
  var active = "all";

  /* ---------- helpers ---------- */
  function money(n) {
    return n === 0 ? "Free" : "$" + n;
  }
  function platformLabel(p) {
    return { framer: "Framer", figma: "Figma", canva: "Canva", wordpress: "WordPress" }[p] || p;
  }

  /* ---------- mock preview (pure CSS, themed per product) ---------- */
  function mock(t) {
    return (
      '<div class="mock">' +
        '<div class="mock-bar"><i></i><i></i><i></i><div class="mock-url"></div></div>' +
        '<div class="mock-body" style="background:' + t.bg + '">' +
          '<div class="mock-hero" style="background:' + t.accent + '"></div>' +
          '<div class="mock-sub opacity-60" style="background:' + t.light + ';width:88%"></div>' +
          '<div class="mock-sub opacity-40" style="background:' + t.light + ';width:64%"></div>' +
          '<div class="mock-row">' +
            '<div class="mock-box" style="background:' + t.accent + '"></div>' +
            '<div class="mock-box opacity-60" style="background:' + t.accent + '"></div>' +
            '<div class="mock-box opacity-30" style="background:' + t.accent + '"></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- card ---------- */
  function card(t) {
    var soon = t.status === "coming-soon";
    var hasBuy = t.buyUrl && t.buyUrl.length > 0;
    var hasDemo = t.demoUrl && t.demoUrl.length > 0;

    var actions;
    if (soon) {
      actions = '<button class="btn btn-outline card-notify" data-id="' + t.id + '">Notify me</button>';
    } else {
      var prev = hasDemo
        ? '<a class="btn btn-outline" href="' + t.demoUrl + '" target="_blank" rel="noopener">Preview</a>'
        : '<button class="btn btn-outline card-preview" data-id="' + t.id + '">Preview</button>';
      var buy = hasBuy
        ? '<a class="btn btn-buy" href="' + t.buyUrl + '" target="_blank" rel="noopener">Get template</a>'
        : '<button class="btn btn-buy card-buy" data-id="' + t.id + '">Get template</button>';
      actions = prev + buy;
    }

    var tags = t.tags.map(function (x) { return '<span class="tag">' + x + '</span>'; }).join("");

    return (
      '<article class="card" data-platform="' + t.platform + '" data-reveal>' +
        '<div class="preview">' +
          '<div class="preview-inner">' + mock(t.theme) + '</div>' +
          '<span class="badge-platform">' + platformLabel(t.platform) + '</span>' +
          (soon ? '<div class="badge-soon"><span>Coming soon</span></div>' : '') +
        '</div>' +
        '<div class="card-body">' +
          '<div class="card-top">' +
            '<div><div class="card-name">' + t.name + '</div><div class="card-cat">' + t.category + '</div></div>' +
            '<div class="card-price">' + money(t.price) + (soon ? '<small>· soon</small>' : '') + '</div>' +
          '</div>' +
          '<p class="card-desc">' + t.desc + '</p>' +
          '<div class="card-tags">' + tags + '</div>' +
          '<div class="card-actions">' + actions + '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /* NOTE: innerHTML below is safe — all interpolated values come from the
     trusted, author-controlled TEMPLATES array in data.js (no user input). */
  /* ---------- render ---------- */
  function render() {
    var list = active === "all" ? TEMPLATES : TEMPLATES.filter(function (t) { return t.platform === active; });
    grid.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
    observeReveals();
  }

  /* ---------- filters ---------- */
  filterBar.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter");
    if (!btn) return;
    active = btn.getAttribute("data-filter");
    filterBar.querySelectorAll(".filter").forEach(function (f) { f.classList.remove("is-active"); });
    btn.classList.add("is-active");
    render();
  });

  /* ---------- buy / notify / preview behaviour (event delegation) ---------- */
  function toast(msg) {
    var n = document.createElement("div");
    n.textContent = msg;
    n.style.cssText = "position:fixed;left:50%;bottom:32px;transform:translateX(-50%);z-index:200;" +
      "background:#1a1613;color:#f5f1ea;border:1px solid #3a302a;padding:14px 22px;border-radius:999px;" +
      "font-family:Manrope,sans-serif;font-size:14px;font-weight:500;box-shadow:0 12px 40px -10px rgba(0,0,0,.8);" +
      "opacity:0;transition:opacity .25s ease;max-width:90vw;text-align:center;";
    document.body.appendChild(n);
    requestAnimationFrame(function () { n.style.opacity = "1"; });
    setTimeout(function () { n.style.opacity = "0"; setTimeout(function () { n.remove(); }, 300); }, 3200);
  }

  grid.addEventListener("click", function (e) {
    var buy = e.target.closest(".card-buy");
    var notify = e.target.closest(".card-notify");
    var prev = e.target.closest(".card-preview");
    if (buy) {
      toast("Checkout goes live once Polar is connected — you'll get an email the moment it's ready.");
    } else if (notify) {
      toast("Noted. We'll email you the moment this template drops.");
    } else if (prev) {
      toast("Live demo publishes with the template — preview coming shortly.");
    }
  });

  /* ---------- subscribe ---------- */
  var form = document.getElementById("subscribe");
  var note = document.getElementById("subscribe-note");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("email").value.trim();
    if (!email) return;
    note.textContent = "You're on the list — new drops straight to your inbox.";
    form.reset();
    /* TODO: wire to Polar / newsletter when account is live. */
  });

  /* ---------- reveals (fails open: content visible by default) ---------- */
  var revealObserver;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) return;
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.style.opacity = "1";
            en.target.style.transform = "none";
            revealObserver.unobserve(en.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    }
    grid.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(14px)";
      revealObserver.observe(el);
    });
    /* safety pass: never leave content stuck invisible */
    setTimeout(function () {
      grid.querySelectorAll("[data-reveal]").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && el.style.opacity === "0") {
          el.style.opacity = "1"; el.style.transform = "none";
        }
      });
    }, 1400);
  }

  /* ---------- stat + year ---------- */
  document.getElementById("stat-count").textContent = TEMPLATES.length + "+";
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- go ---------- */
  render();
})();
