(function () {
    var canvas = document.getElementById("bg-tokens");
    if (!canvas || !canvas.getContext) return;

    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    var WORDS = ["+=", "&&", "!=", "==", "<<", ">>", "cout", "cin >>", "abs()", "if()", "for()", "set<>", "map<>", "vector<>", "++", "{ }", "::", "return"];
    var parts = [];
    var mouse = { x: -9999, y: -9999, on: false };
    var colors = { token: "#7FA8CC", min: 0.2, max: 0.4, line: "rgba(127, 168, 204, 0.45)" };
    var running = false;
    var raf = 0;
    var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    function reduceMotion() {
        return reduceQuery.matches;
    }

    function rand(i) {
        var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
        return x - Math.floor(x);
    }

    function readColors() {
        var cs = getComputedStyle(document.documentElement);
        var token = cs.getPropertyValue("--token").trim();
        var line = cs.getPropertyValue("--token-line").trim();
        var min = parseFloat(cs.getPropertyValue("--token-min"));
        var max = parseFloat(cs.getPropertyValue("--token-max"));
        if (token) colors.token = token;
        if (line) colors.line = line;
        if (!isNaN(min)) colors.min = min;
        if (!isNaN(max)) colors.max = max;
    }

    function countFor(width) {
        if (width < 640) return 12;
        if (width < 1024) return 22;
        return 34;
    }

    function layout() {
        var n = countFor(window.innerWidth);
        var w = window.innerWidth;
        var h = window.innerHeight;
        var next = [];
        for (var i = 0; i < n; i++) {
            var prev = parts[i];
            next.push({
                text: WORDS[i % WORDS.length],
                x: prev ? Math.min(Math.max(prev.x, 0), w) : rand(i + 1) * w,
                y: prev ? Math.min(Math.max(prev.y, 0), h) : rand(i + 8) * h,
                vx: ((rand(i + 3) - 0.5) * 0.22) || 0.05,
                vy: ((rand(i + 5) - 0.5) * 0.16) || 0.04,
                size: 12 + Math.round(rand(i + 7) * 8),
                rot: (rand(i + 11) - 0.5) * 0.08,
                factor: rand(i + 13),
                ox: prev ? prev.ox : 0,
                oy: prev ? prev.oy : 0
            });
        }
        parts = next;
    }

    function resize() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var w = window.innerWidth;
        var h = window.innerHeight;
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        layout();
        if (reduceMotion()) draw();
    }

    function draw() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);

        var i, j, a, b, dx, dy, dist;
        for (i = 0; i < parts.length; i++) {
            for (j = i + 1; j < parts.length; j++) {
                a = parts[i];
                b = parts[j];
                dx = (a.x + a.ox) - (b.x + b.ox);
                dy = (a.y + a.oy) - (b.y + b.oy);
                dist = Math.hypot(dx, dy);
                if (dist < 150) {
                    ctx.globalAlpha = (1 - dist / 150) * 0.28;
                    ctx.strokeStyle = colors.line;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(a.x + a.ox, a.y + a.oy);
                    ctx.lineTo(b.x + b.ox, b.y + b.oy);
                    ctx.stroke();
                }
            }
        }

        for (i = 0; i < parts.length; i++) {
            a = parts[i];
            var alpha = colors.min + a.factor * (colors.max - colors.min);
            var near = Math.min(1, Math.hypot(a.ox, a.oy) / 26);
            alpha = Math.min(colors.max + 0.08, alpha + near * 0.1);
            ctx.save();
            ctx.translate(a.x + a.ox, a.y + a.oy);
            ctx.rotate(a.rot);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = colors.token;
            ctx.font = a.size + "px 'JetBrains Mono', ui-monospace, monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(a.text, 0, 0);
            ctx.restore();
        }
        ctx.globalAlpha = 1;
    }

    function step() {
        if (!running) return;
        var w = window.innerWidth;
        var h = window.innerHeight;
        var hover = mouse.on && fineQuery.matches && w >= 700;
        var i, t, dx, dy, dist, tx, ty, force;

        for (i = 0; i < parts.length; i++) {
            t = parts[i];
            t.x += t.vx;
            t.y += t.vy;
            if (t.x < -48) t.x = w + 24;
            if (t.x > w + 48) t.x = -24;
            if (t.y < -48) t.y = h + 24;
            if (t.y > h + 48) t.y = -24;

            tx = 0;
            ty = 0;
            if (hover) {
                dx = t.x - mouse.x;
                dy = t.y - mouse.y;
                dist = Math.hypot(dx, dy);
                if (dist < 120 && dist > 0.01) {
                    force = (120 - dist) / 120;
                    tx = (dx / dist) * force * 26;
                    ty = (dy / dist) * force * 26;
                }
            }
            t.ox += (tx - t.ox) * 0.08;
            t.oy += (ty - t.oy) * 0.08;
        }

        draw();
        raf = requestAnimationFrame(step);
    }

    function start() {
        if (running || reduceMotion()) return;
        running = true;
        raf = requestAnimationFrame(step);
    }

    function stop() {
        running = false;
        cancelAnimationFrame(raf);
    }

    window.addEventListener("pointermove", function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.on = true;
    });

    document.addEventListener("mouseout", function (e) {
        if (!e.relatedTarget && !e.toElement) mouse.on = false;
    });

    window.addEventListener("resize", resize);

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) stop();
        else start();
    });

    document.documentElement.addEventListener("themechange", function () {
        readColors();
        if (reduceMotion()) draw();
    });

    if (reduceQuery.addEventListener) {
        reduceQuery.addEventListener("change", function () {
            if (reduceMotion()) {
                stop();
                draw();
            } else {
                start();
            }
        });
    }

    readColors();
    resize();
    start();

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
            if (reduceMotion()) draw();
        });
    }
})();
