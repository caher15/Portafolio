(function () {
    var root = document.documentElement;
    var btn = document.getElementById("theme-pull");
    if (!btn) return;

    var ignoreClick = false;
    var dragging = false;
    var startY = 0;
    var pulling = false;

    function current() {
        return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }

    function sync() {
        var dark = current() === "dark";
        btn.setAttribute("aria-pressed", dark ? "true" : "false");
        var lightLabel = window.I18N ? window.I18N.t("theme.light") : "Cambiar a modo claro";
        var darkLabel = window.I18N ? window.I18N.t("theme.dark") : "Cambiar a modo oscuro";
        btn.setAttribute("aria-label", dark ? lightLabel : darkLabel);
    }

    function apply(next) {
        root.setAttribute("data-theme", next);
        try {
            localStorage.setItem("theme", next);
        } catch (e) {}
        sync();
        root.dispatchEvent(new CustomEvent("themechange", { detail: { theme: next } }));
    }

    function pullAndToggle() {
        if (pulling) return;
        pulling = true;
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        btn.classList.remove("is-pulling");
        void btn.offsetWidth;
        if (!reduce) btn.classList.add("is-pulling");
        window.setTimeout(function () {
            apply(current() === "dark" ? "light" : "dark");
        }, reduce ? 0 : 180);
        window.setTimeout(function () {
            btn.classList.remove("is-pulling");
            pulling = false;
        }, reduce ? 0 : 480);
    }

    sync();
    document.addEventListener("langchange", sync);

    btn.addEventListener("click", function () {
        if (ignoreClick) {
            ignoreClick = false;
            return;
        }
        pullAndToggle();
    });

    btn.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        dragging = true;
        startY = e.clientY;
        btn.setPointerCapture(e.pointerId);
    });

    btn.addEventListener("pointermove", function (e) {
        if (!dragging || !btn.hasPointerCapture(e.pointerId)) return;
        var dy = e.clientY - startY;
        if (dy > 4) btn.style.setProperty("--pull", Math.min(dy, 34) + "px");
    });

    function endDrag(e) {
        if (!dragging) return;
        var dy = e.clientY - startY;
        dragging = false;
        btn.style.removeProperty("--pull");
        if (dy > 16) {
            ignoreClick = true;
            pullAndToggle();
            window.setTimeout(function () { ignoreClick = false; }, 400);
        }
    }

    btn.addEventListener("pointerup", endDrag);
    btn.addEventListener("pointercancel", function () {
        dragging = false;
        btn.style.removeProperty("--pull");
    });
})();
