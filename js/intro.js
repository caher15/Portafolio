(function () {
    var root = document.getElementById("intro");
    if (!root) return;

    var STORAGE_KEY = "intro-visto";
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var params = new URLSearchParams(window.location.search);
    var force = params.get("intro") === "1";
    var closed = false;
    var autoTimer = 0;
    var holdTimer = 0;

    if (force) clearSeen();

    if (reduceMotion || (!force && readSeen())) {
        skip();
        return;
    }

    buildBursts();
    armOrbits();
    play();

    function readSeen() {
        try {
            return sessionStorage.getItem(STORAGE_KEY) === "1";
        } catch (error) {
            return false;
        }
    }

    function clearSeen() {
        try {
            sessionStorage.removeItem(STORAGE_KEY);
        } catch (error) {}
    }

    function writeSeen() {
        try {
            sessionStorage.setItem(STORAGE_KEY, "1");
        } catch (error) {}
    }

    function skip() {
        root.hidden = true;
        root.setAttribute("aria-hidden", "true");
        root.removeAttribute("role");
        root.removeAttribute("aria-label");
        root.classList.add("intro--done");
    }

    function buildBursts() {
        var sparks = root.querySelector(".intro__sparks");
        var stars = root.querySelector(".intro__stars");
        var i;

        for (i = 0; i < 18; i += 1) {
            var spark = document.createElement("span");
            spark.className = "intro__spark";
            spark.style.setProperty("--a", (i * 20) + "deg");
            spark.style.setProperty("--d", Math.round(90 + (i / 17) * 80) + "px");
            spark.style.setProperty("--delay", ((i / 17) * 0.16).toFixed(3) + "s");
            spark.style.setProperty("--sz", (4 + (i % 5)) + "px");
            sparks.appendChild(spark);
        }

        for (i = 0; i < 16; i += 1) {
            var angle = (i / 16) * Math.PI * 2 + 0.35;
            var dist = 80 + (i % 6) * 15;
            var star = document.createElement("span");
            star.className = "intro__star";
            star.style.setProperty("--sx", String(Math.round(Math.cos(angle) * dist)));
            star.style.setProperty("--sy", String(Math.round(Math.sin(angle) * dist)));
            star.style.setProperty("--ss", (0.4 + (i % 4) * 0.1).toFixed(2));
            star.style.setProperty("--sd", (1.65 + (i / 15) * 2.65).toFixed(2) + "s");
            stars.appendChild(star);
        }
    }

    function armOrbits() {
        var nodes = root.querySelectorAll(".intro__ring, .intro__orb");
        Array.prototype.forEach.call(nodes, function (el) {
            el.addEventListener("animationend", function onEnd(event) {
                if (event.target !== el) return;
                el.removeEventListener("animationend", onEnd);
                el.classList.add("is-orbit");
            });
        });
    }

    function play() {
        document.documentElement.classList.add("intro-is-open");
        root.hidden = false;
        root.setAttribute("role", "dialog");
        root.setAttribute("aria-label", window.I18N ? window.I18N.t("intro.label") : "Introduction Christopher Hdez.");
        document.addEventListener("langchange", function () {
            if (closed || root.hidden) return;
            root.setAttribute("aria-label", window.I18N.t("intro.label"));
        });
        root.setAttribute("aria-hidden", "false");
        root.tabIndex = -1;
        root.classList.add("is-playing");
        root.addEventListener("pointerdown", onPointer);
        document.addEventListener("keydown", onKey);
        holdTimer = window.setTimeout(function () {
            root.classList.add("is-holding");
        }, 3800);
        autoTimer = window.setTimeout(function () {
            dismiss();
        }, 8000);
        root.focus({ preventScroll: true });
    }

    function mailtoTarget(target) {
        return target && target.closest && target.closest('a[href^="mailto:"]');
    }

    function onPointer(event) {
        if (mailtoTarget(event.target)) return;
        dismiss(event);
    }

    function onKey(event) {
        if (event.key === "Tab") return;
        if (closed) return;
        if (mailtoTarget(event.target) && (event.key === "Enter" || event.key === " ")) return;
        dismiss(event);
    }

    function dismiss(event) {
        if (closed) return;
        closed = true;
        window.clearTimeout(autoTimer);
        window.clearTimeout(holdTimer);
        document.removeEventListener("keydown", onKey);
        root.removeEventListener("pointerdown", onPointer);
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        root.classList.add("is-out");
        window.setTimeout(finish, 280);
    }

    function finish() {
        root.hidden = true;
        root.setAttribute("aria-hidden", "true");
        root.removeAttribute("role");
        root.removeAttribute("aria-label");
        root.classList.remove("is-playing", "is-holding", "is-out");
        root.classList.add("intro--done");
        document.documentElement.classList.remove("intro-is-open");
        writeSeen();
    }
})();
