(function () {
    var projects = window.FEATURED_PROJECTS || [];
    var grid = document.getElementById("featured-grid");
    var dialog = document.getElementById("featured-dialog");
    var content = document.getElementById("featured-dialog-content");
    var lastFocus = null;
    var openId = null;
    var cardObserver = null;
    var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function text(key, fallback) {
        if (window.I18N) return window.I18N.t(key);
        return fallback;
    }

    function localized(project) {
        var pack;
        var copy;
        var key;
        if (!window.I18N || window.I18N.lang() !== "es" || !window.FEATURED_ES) return project;
        pack = window.FEATURED_ES[project.id];
        if (!pack) return project;
        copy = {};
        for (key in project) {
            if (Object.prototype.hasOwnProperty.call(project, key)) copy[key] = project[key];
        }
        for (key in pack) {
            if (Object.prototype.hasOwnProperty.call(pack, key)) copy[key] = pack[key];
        }
        return copy;
    }

    if (!grid || !dialog || !content || !projects.length) return;

    var PLACEHOLDER_TOKENS = [
        { text: "vector<>", top: "18%", left: "7%" },
        { text: "cout", top: "24%", left: "74%" },
        { text: "for()", top: "70%", left: "9%" },
        { text: "return", top: "66%", left: "72%" },
        { text: "map<>", top: "42%", left: "82%" }
    ];

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    function pad(index) {
        var n = index + 1;
        return n < 10 ? "0" + n : String(n);
    }

    function chipList(items, className) {
        var list = el("ul", className || "chip-list");
        items.forEach(function (item) {
            list.appendChild(el("li", "", item));
        });
        return list;
    }

    function statusBadge(status) {
        var badge = el("span", "featured__status");
        var dot = el("span", "timeline__pulse");
        dot.setAttribute("aria-hidden", "true");
        badge.appendChild(dot);
        badge.appendChild(document.createTextNode(status));
        return badge;
    }

    function placeholder(filename) {
        var panel = el("div", "featured__placeholder");
        panel.setAttribute("aria-hidden", "true");
        PLACEHOLDER_TOKENS.forEach(function (token) {
            var mark = el("span", "featured__token", token.text);
            mark.style.top = token.top;
            mark.style.left = token.left;
            panel.appendChild(mark);
        });
        panel.appendChild(el("p", "featured__filename-lg", filename));
        return panel;
    }

    function shotImg(shot, className) {
        var img = el("img", className);
        img.src = shot.src;
        img.alt = shot.alt || "";
        return img;
    }

    function splitVisual(views) {
        var visual = el("div", "featured__visual featured__visual--split");
        var phones = el("div", "featured__phones");
        visual.appendChild(shotImg(views.desk, "featured__desk"));
        phones.appendChild(shotImg(views.card || views.mobile[views.mobile.length - 1]));
        visual.appendChild(phones);
        return visual;
    }

    function visualFor(project) {
        if (project.views && project.views.desk && project.views.mobile) {
            return splitVisual(project.views);
        }
        var visual = el("div", "featured__visual");
        if (project.image) {
            visual.classList.add("featured__visual--photo");
            if (project.imageFit === "contain") visual.classList.add("featured__visual--contain");
            var img = el("img");
            img.src = project.image;
            img.alt = project.title;
            visual.appendChild(img);
            return visual;
        }
        visual.appendChild(placeholder(project.filename));
        return visual;
    }

    function techPreview(technologies) {
        var shown = technologies.slice(0, 8);
        var extra = technologies.length - shown.length;
        if (extra > 0) shown.push("+" + extra);
        return chipList(shown, "chip-list");
    }

    function renderCard(project, index) {
        var card = el("article", "featured__card");
        if (index === 0) card.classList.add("featured__card--lead");
        card.style.transitionDelay = (index * 100) + "ms";

        var tab = el("div", "featured__tab");
        var dots = el("span", "featured__dots");
        dots.setAttribute("aria-hidden", "true");
        dots.appendChild(el("span"));
        dots.appendChild(el("span"));
        dots.appendChild(el("span"));
        tab.appendChild(dots);
        tab.appendChild(el("span", "featured__filename", project.filename));

        var body = el("div", "featured__body");
        var meta = el("div", "featured__meta");
        meta.appendChild(el("span", "featured__index", pad(index)));
        meta.appendChild(el("span", "featured__dates", project.dates));
        meta.appendChild(statusBadge(project.status));

        var open = el("button", "btn-link", text("featured.case", "View case study"));
        open.type = "button";
        open.setAttribute("data-featured-open", project.id);
        open.setAttribute("aria-haspopup", "dialog");

        body.appendChild(meta);
        body.appendChild(el("h3", "", project.title));
        body.appendChild(el("p", "featured__role", project.role));
        body.appendChild(el("p", "featured__summary", project.summary));
        body.appendChild(chipList(project.highlights, "chip-list featured__highlights"));
        body.appendChild(techPreview(project.technologies));
        body.appendChild(open);

        card.appendChild(visualFor(project));
        card.appendChild(tab);
        card.appendChild(body);
        return card;
    }

    function viewGallery(views) {
        var wrap = el("div", "featured-views");
        var phones = el("div", "featured-views__phones");
        wrap.appendChild(shotImg(views.desk, "featured-views__desk"));
        views.mobile.forEach(function (shot) {
            phones.appendChild(shotImg(shot));
        });
        wrap.appendChild(phones);
        return wrap;
    }

    function shotGallery(images) {
        var gallery = el("div", "timeline__gallery timeline__gallery--pair");
        images.forEach(function (shot) {
            var img = el("img");
            img.src = shot.src;
            img.alt = shot.alt || "";
            gallery.appendChild(img);
        });
        return gallery;
    }

    function detailBlock(heading, items) {
        if (!items || !items.length) return null;
        var section = el("section", "featured-dialog__block");
        section.appendChild(el("h3", "", heading));
        var list = el("ul");
        items.forEach(function (item) {
            var li = el("li");
            li.appendChild(el("strong", "", item.label + ":"));
            li.appendChild(document.createTextNode(" " + item.text));
            list.appendChild(li);
        });
        section.appendChild(list);
        return section;
    }

    function findProject(id) {
        var i;
        for (i = 0; i < projects.length; i += 1) {
            if (projects[i].id === id) return projects[i];
        }
        return null;
    }

    function renderDialog(project) {
        var summary;
        var block;
        content.textContent = "";
        content.appendChild(el("h2", "featured-dialog__title", project.title));
        content.lastChild.id = "featured-dialog-title";

        var meta = el("div", "featured-dialog__meta");
        meta.appendChild(el("p", "featured__role", project.role));
        meta.appendChild(el("p", "featured-dialog__dates", project.dates));
        meta.appendChild(statusBadge(project.status));
        content.appendChild(meta);

        summary = el("p", "featured-dialog__summary", project.summary);
        content.appendChild(summary);
        if (project.views && project.views.desk && project.views.mobile) content.appendChild(viewGallery(project.views));
        else if (project.images && project.images.length) content.appendChild(shotGallery(project.images));

        block = detailBlock(text("featured.impact", "Project Impact"), project.impact);
        if (block) content.appendChild(block);
        block = detailBlock(text("featured.technical", "Technical Contributions"), project.technical);
        if (block) content.appendChild(block);
        block = detailBlock(text("featured.leadership", "Leadership & Project Management"), project.leadership);
        if (block) content.appendChild(block);

        content.appendChild(chipList(project.technologies, "chip-list"));
    }

    function unlock() {
        document.documentElement.classList.remove("featured-lock");
        if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
        lastFocus = null;
        openId = null;
    }

    function openCase(id, opener) {
        var project = findProject(id);
        var sheet;
        var closeBtn;
        if (!project) return;
        openId = id;
        lastFocus = opener || document.activeElement;
        renderDialog(localized(project));
        sheet = dialog.querySelector(".featured-dialog__sheet");
        if (sheet) sheet.scrollTop = 0;
        if (!dialog.open && typeof dialog.showModal === "function") dialog.showModal();
        document.documentElement.classList.add("featured-lock");
        closeBtn = dialog.querySelector(".featured-dialog__close");
        if (closeBtn) closeBtn.focus();
    }

    function watchCards() {
        var cards = grid.querySelectorAll(".featured__card");
        if (cardObserver) {
            cardObserver.disconnect();
            cardObserver = null;
        }
        if (reduceQuery.matches || !("IntersectionObserver" in window)) {
            Array.prototype.forEach.call(cards, function (card) {
                card.classList.add("is-in");
                card.style.transitionDelay = "0s";
            });
            return;
        }

        cardObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var card;
                if (!entry.isIntersecting) return;
                card = entry.target;
                card.classList.add("is-in");
                cardObserver.unobserve(card);
                card.addEventListener("transitionend", function onEnd(event) {
                    if (event.propertyName !== "opacity" && event.propertyName !== "transform") return;
                    card.style.transitionDelay = "0s";
                    card.removeEventListener("transitionend", onEnd);
                });
            });
        }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

        Array.prototype.forEach.call(cards, function (card) {
            cardObserver.observe(card);
        });
    }

    function renderAll() {
        var current = openId ? findProject(openId) : null;
        grid.textContent = "";
        projects.forEach(function (project, index) {
            grid.appendChild(renderCard(localized(project), index));
        });
        watchCards();
        if (dialog.open && current) renderDialog(localized(current));
    }

    renderAll();
    document.addEventListener("langchange", renderAll);

    document.addEventListener("click", function (event) {
        var opener = event.target.closest("[data-featured-open]");
        if (!opener) return;
        openCase(opener.getAttribute("data-featured-open"), opener);
    });

    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) dialog.close();
    });

    dialog.querySelector(".featured-dialog__close").addEventListener("click", function () {
        dialog.close();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape" || !dialog.open) return;
        event.preventDefault();
        dialog.close();
    });

    dialog.addEventListener("close", unlock);
})();
