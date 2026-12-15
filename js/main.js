/*==================== SHOW NAVBAR ====================*/
const menuIcon = (el) => (el ? el.querySelector(".bx") || el : null)

const setMenuIcon = (icon, open) => {
    if (!icon) return
    icon.classList.toggle("bx-menu", !open)
    icon.classList.toggle("bx-x", open)
}

const showMenu = (headerToggle, navbarId) => {
    const toggleBtn = document.getElementById(headerToggle),
          nav = document.getElementById(navbarId)
    
    if (toggleBtn && nav) {
        toggleBtn.addEventListener('click', () => {
            const open = nav.classList.toggle('show-menu')
            setMenuIcon(menuIcon(toggleBtn), open)
            toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false')
        })
    }
}
showMenu('header-toggle','navbar')


/*==================== LINK ACTIVE ====================*/
const linkColor = document.querySelectorAll('.nav__link')

function colorLink(){
    linkColor.forEach(l => l.classList.remove('active'))
    this.classList.add('active')
}

linkColor.forEach(l => l.addEventListener('click', colorLink))

const nav = document.getElementById("navbar");
const toggleBtn = document.getElementById("header-toggle");

const navLinks = document.querySelectorAll("#navbar a[href^='#']:not([href='#'])");

navLinks.forEach(link => {
    link.addEventListener("click", (event) => {
        if (event.target.closest(".nav__dropdown-icon")) return;
        nav.classList.remove("show-menu");
        document.querySelectorAll(".nav__dropdown.is-open").forEach((item) => {
            item.classList.remove("is-open");
        });
        setMenuIcon(menuIcon(toggleBtn), false);
        if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
    });
});


/*==================== DROPDOWN ====================*/
document.querySelectorAll(".nav__dropdown > .nav__link").forEach(link => {
    link.addEventListener("click", (e) => {
        if (!e.target.closest(".nav__dropdown-icon")) return;
        e.preventDefault();
        link.parentElement.classList.toggle("is-open");
    });
});
/*==================== REVEAL PROJECT TITTLE ====================*/
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".js-reveal");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); 
        }
      });
    },
    {
      threshold: 0.3 
    }
  );

  reveals.forEach(el => observer.observe(el));
});
/*==================== PROJECTS ANIMATION ====================*/

const btn = document.querySelector(".projects-more-btn");
const extra = document.querySelector(".projects-extra");

if (btn && extra) {
  btn.addEventListener("click", () => {
    extra.classList.toggle("is-open");

    btn.textContent = extra.classList.contains("is-open")
      ? "View less projects"
      : "View more projects";
  });
}
/*==================== TEXT ANIMATION ====================*/
function toggleText() {
    let dots = document.getElementById("dots");
    let moreText = document.getElementById("more");
    let btn = document.getElementById("btnMore");

    if (moreText.style.display === "none") {
        moreText.style.display = "inline";
        dots.style.display = "none";
        btn.innerText = "less";
    } else {
        moreText.style.display = "none";
        dots.style.display = "inline";
        btn.innerText = "more...";
    }
}
function toggleText2() {
    let dots = document.getElementById("dots2");
    let moreText = document.getElementById("more2");
    let btn = document.getElementById("btnMore2");

    if (moreText.style.display === "none") {
        moreText.style.display = "block";
        dots.style.display = "none";
        btn.innerText = "less";
    } else {
        moreText.style.display = "none";
        dots.style.display = "inline";
        btn.innerText = "more...";
    }
}

/*==================== CAROUSEL TOAST ====================*/

const carousel = document.getElementById("carrusel");
const toast = document.getElementById("toast-hint");

function toastLabel() {
    const mobile = window.innerWidth < 768;
    if (window.I18N) return window.I18N.t(mobile ? "toast.tap" : "toast.hover");
    return mobile ? "Tap the image " : "Click or hover the image ";
}

if (carousel && toast) {
    const toastText = toast.querySelector("span");
    const writeToast = () => {
        if (toastText) toastText.textContent = toastLabel();
        else toast.innerText = toastLabel();
    };
    writeToast();
    document.addEventListener("langchange", writeToast);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                toast.classList.add("show");
                setTimeout(() => {
                    toast.classList.remove("show");
                }, 4000);
                observer.unobserve(carousel);
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(carousel);

    document.querySelectorAll("#carrusel img").forEach(img => {
        img.addEventListener("click", () => {
            toast.classList.remove("show");
        });
    });
}

/*==================== TIMELINE ====================*/
(function () {
    var root = document.querySelector("[data-timeline]");
    if (!root) return;

    var items = Array.prototype.slice.call(root.querySelectorAll(".timeline__item"));
    var filters = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function setSides() {
        var visible = 0;
        items.forEach(function (item) {
            if (item.classList.contains("is-hidden")) return;
            item.classList.toggle("timeline__item--left", visible % 2 === 0);
            item.classList.toggle("timeline__item--right", visible % 2 === 1);
            visible += 1;
        });
    }

    function updateLine() {
        if (reduce) {
            root.style.setProperty("--line-progress", "1");
            return;
        }
        var rect = root.getBoundingClientRect();
        var view = window.innerHeight || 1;
        var progress = (view * 0.9 - rect.top) / (rect.height + view * 0.15);
        if (progress < 0) progress = 0;
        if (progress > 1) progress = 1;
        root.style.setProperty("--line-progress", String(progress));
    }

    function applyFilter(filter) {
        filters.forEach(function (button) {
            var on = button.getAttribute("data-filter") === filter;
            button.classList.toggle("is-active", on);
            button.setAttribute("aria-pressed", on ? "true" : "false");
        });
        items.forEach(function (item) {
            var show = filter === "all" || item.getAttribute("data-type") === filter;
            item.classList.toggle("is-hidden", !show);
        });
        setSides();
        updateLine();
    }

    filters.forEach(function (button) {
        button.addEventListener("click", function () {
            applyFilter(button.getAttribute("data-filter"));
        });
    });

    document.querySelectorAll("[data-nav-filter]").forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (event.target.closest(".nav__dropdown-icon")) return;
            applyFilter(link.getAttribute("data-nav-filter"));
        });
    });

    function revealHash() {
        var id = (window.location.hash || "").slice(1);
        if (!id) return;
        var target = document.getElementById(id);
        if (!target || !root.contains(target) || !target.classList.contains("timeline__item")) return;
        if (target.classList.contains("is-hidden")) applyFilter("all");
    }

    window.addEventListener("hashchange", revealHash);
    root.addEventListener("transitionend", function (event) {
        if (event.target.classList && event.target.classList.contains("timeline__item")) updateLine();
    });

    if (reduce) {
        items.forEach(function (item) { item.classList.add("is-in"); });
        updateLine();
        revealHash();
        return;
    }

    var cardObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            cardObserver.unobserve(entry.target);
        });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

    items.forEach(function (item) { cardObserver.observe(item); });
    window.addEventListener("scroll", updateLine, { passive: true });
    window.addEventListener("resize", updateLine);
    updateLine();
    revealHash();
})();

/*==================== CETI AWARD ====================*/
(function () {
    var toggle = document.querySelector(".education-award__toggle");
    var award = document.getElementById("ceti-award");
    if (!toggle || !award) return;

    var label = toggle.querySelector("[data-i18n]");

    function setOpen(open) {
        award.classList.toggle("is-open", open);
        toggle.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        if (!label) return;
        label.setAttribute("data-i18n", open ? "edu.awardLess" : "edu.awardMore");
        if (window.I18N) label.textContent = window.I18N.t(label.getAttribute("data-i18n"));
    }

    toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
})();
