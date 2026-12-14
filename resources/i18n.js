(function () {
    "use strict";

    var SUPPORTED = ["en", "es"];
    var STORAGE_KEY = "lang";

    var STRINGS = {
        en: {
            "gallery.alt": "Calakas Sonoras, photo {n} of {total}",
            "gallery.counter": "{n} / {total}",
            "lang.label": "LANGUAGE",
        },
        es: {
            // header nav
            "nav.home": "INICIO",
            "nav.about": "NOSOTROS",
            "nav.gallery": "GALERÍA",
            "nav.contact": "CONTACTO",
            "lang.label": "IDIOMA",

            // Page titles
            "title.home": "Calakas Sonoras — Inicio",
            "title.about": "Calakas Sonoras — Nosotros",
            "title.gallery": "Calakas Sonoras — Galería",
            "title.contact": "Calakas Sonoras — Contacto",
            "title.404": "Calakas Sonoras — Página no encontrada",

            // Home
            "home.logoAlt": "Calakas Sonoras: rock en español desde Milwaukee, Wisconsin",
            "home.cta": "Contrataciones",
            "home.seoHeading": "Calakas Sonoras — Inicio",
            "home.seoText":
                "La página oficial de CALAKAS SONORAS, una banda de rock en español de 8 integrantes de Milwaukee, WI, especializada en presentaciones en vivo. <a href=\"./about\">Conoce más</a>",

            // About
            "about.heading": "NOSOTROS",
            "about.p1":
                "CALAKAS SONORAS es una banda de 8 integrantes de Milwaukee, WI, que se especializa en presentaciones en vivo. Con una combinación de rock en español, ska y cumbia, el grupo interpreta a artistas clásicos de estos géneros, como Caifanes, Soda Stereo, Maná, Enanitos Verdes, Panteón Rococó, El Haragán y Compañía, Tijuana No!, Inspector, Mon Laferte y muchos más. Con su sección de dos trompetas, la banda también toca cumbias clásicas de artistas como Los Ángeles Azules, SuperMerk2 y Grupo Soñador, entre otros. Además de los covers, el grupo ha compuesto música original, cuyo lanzamiento oficial llegará muy pronto.",
            "about.p2":
                "Donde sea que toquen, Calakas Sonoras crea un ambiente lleno de energía y baile. Su mezcla de géneros lleva una fusión emocionante de rock mexicano y latino a todo tipo de eventos: festivales (como la <a href=\"https://www.youtube.com/watch?v=xm3zAUA5NL4\" target=\"_blank\" rel=\"noopener\"><b>Mexican Fiesta de Milwaukee 2026</b></a>), <a href=\"https://www.cactusclubmilwaukee.com/artists/calakas-sonoras/\" target=\"_blank\" rel=\"noopener\">foros</a> <a href=\"https://xrayarcade.com/calendar/2025/10/31/vortxz\" target=\"_blank\" rel=\"noopener\">de música</a>, <a href=\"https://www.youtube.com/watch?v=vfoMLUfY0HI\" target=\"_blank\" rel=\"noopener\">restaurantes, bares y antros</a>, <a href=\"https://www.wisn.com/article/calakas-sonoras-music-milwaukee-zocalo-hispanic-heritage-month/73944312\" target=\"_blank\" rel=\"noopener\">eventos comunitarios</a> y <a href=\"https://www.cactusclubmilwaukee.com/events/pulpa-de-guayaba-calakas-sonora-dj-pan-fino/\" target=\"_blank\" rel=\"noopener\">conciertos a beneficio</a>, eventos deportivos (como las transmisiones del Mundial 2026 en Zócalo Food Park) ¡y <b>todo tipo de eventos privados</b> (bodas, quinceañeras, pedidas de mano, cumpleaños, posadas, fiestas, etc.)!",
            "about.booking":
                "Para contrataciones, escríbenos a <a href=\"mailto:booking@calakassonoras.com\">booking@calakassonoras.com</a> o envíanos un mensaje de texto al <a href=\"sms:+14145010900\">(414) 501-0900</a>.",
            "about.socials":
                "También estamos en redes sociales: <a href=\"https://instagram.com/calakas_sonoras\" target=\"_blank\" rel=\"noopener\">Instagram</a>, <a href=\"https://www.facebook.com/61573621077540/about/\" target=\"_blank\" rel=\"noopener\">Facebook</a>, <a href=\"https://www.tiktok.com/@calakas_sonoras\" target=\"_blank\" rel=\"noopener\">TikTok</a> y <a href=\"https://www.youtube.com/@CalakasSonoras\" target=\"_blank\" rel=\"noopener\">YouTube</a>.",
            "about.photoAlt": "Calakas Sonoras tocando en vivo en Viva MKE",
            "role.vocalsLead": "voz y guitarra líder",
            "role.vocals": "voz",
            "role.rhythm": "guitarra rítmica",
            "role.bass": "bajo",
            "role.drums": "batería y voz",
            "role.percussion": "percusiones",
            "role.trumpet": "trompeta",

            // Contact
            "contact.heading": "CONTACTO",
            "contact.photoAlt": "Calakas Sonoras en el escenario, foto con lente ojo de pez",

            // Gallery
            "gallery.prev": "Foto anterior",
            "gallery.next": "Foto siguiente",
            "gallery.alt": "Calakas Sonoras en vivo, foto {n} de {total}",
            "gallery.counter": "{n} / {total}",

            // 404
            "404.heading": "Página no encontrada",
            "404.text":
                "Este sitio es muy nuevo y esta página aún no está disponible. Vuelve a consultar más tarde, ¡porfaaa!",
            "404.home": "Regresar al inicio",
            "404.gifAlt": "En construcción",
        },
    };

    var current = null;

    function normalize(tag) {
        if (!tag) return null;
        var base = String(tag).toLowerCase().split("-")[0];
        return SUPPORTED.indexOf(base) !== -1 ? base : null;
    }

    function savedLang() {
        try {
            return normalize(localStorage.getItem(STORAGE_KEY));
        } catch (e) {
            return null;
        }
    }

    function saveLang(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {
            /* storage unavailable (private mode, etc.): choice lasts for this page view only */
        }
    }

    function browserLang() {
        var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
        for (var i = 0; i < list.length; i++) {
            var lang = normalize(list[i]);
            if (lang) return lang;
        }
        return "en";
    }

    function format(str, vars) {
        if (!vars) return str;
        return str.replace(/\{(\w+)\}/g, function (m, name) {
            return name in vars ? vars[name] : m;
        });
    }

    function t(key, vars) {
        var table = STRINGS[current] || {};
        var str = key in table ? table[key] : STRINGS.en[key];
        return str === undefined ? key : format(str, vars);
    }

    function translateElements(lang) {
        var nodes = document.querySelectorAll("[data-i18n]");
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            var key = el.getAttribute("data-i18n");
            var isTitle = el.tagName === "TITLE";
            // Remember the original (English) markup the first time we see the element.
            if (el.__i18nEn === undefined) el.__i18nEn = isTitle ? el.textContent : el.innerHTML;
            var value = lang === "en" ? el.__i18nEn : STRINGS[lang][key];
            if (value === undefined) value = el.__i18nEn;
            if (isTitle) el.textContent = value;
            else el.innerHTML = value;
        }

        var attrNodes = document.querySelectorAll("[data-i18n-attr]");
        for (var j = 0; j < attrNodes.length; j++) {
            var node = attrNodes[j];
            if (!node.__i18nAttrEn) node.__i18nAttrEn = {};
            var pairs = node.getAttribute("data-i18n-attr").split(";");
            for (var k = 0; k < pairs.length; k++) {
                var parts = pairs[k].split(":");
                var attr = parts[0].trim();
                var attrKey = (parts[1] || "").trim();
                if (!attr || !attrKey) continue;
                if (!(attr in node.__i18nAttrEn)) node.__i18nAttrEn[attr] = node.getAttribute(attr) || "";
                var attrValue = lang === "en" ? node.__i18nAttrEn[attr] : STRINGS[lang][attrKey];
                node.setAttribute(attr, attrValue === undefined ? node.__i18nAttrEn[attr] : attrValue);
            }
        }
    }

    function updateSwitches(lang) {
        var buttons = document.querySelectorAll("[data-set-lang]");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-set-lang") === lang));
        }
    }

    function apply(lang) {
        lang = normalize(lang) || "en";
        if (lang === current) return;
        current = lang;
        document.documentElement.lang = lang;
        translateElements(lang);
        updateSwitches(lang);
        document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: lang } }));
    }

    function setLang(lang, remember) {
        lang = normalize(lang);
        if (!lang) return;
        if (remember) saveLang(lang);
        apply(lang);
    }

    // Initial language: ?lang= in the URL (remembered) > saved choice > browser preference.
    var fromUrl = null;
    try {
        fromUrl = normalize(new URLSearchParams(location.search).get("lang"));
    } catch (e) {
        /* very old browser: ignore */
    }
    if (fromUrl) saveLang(fromUrl);
    apply(fromUrl || savedLang() || browserLang());

    // Enable toggle animations only after the first paint (see .i18n-ready in site.css).
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            document.documentElement.classList.add("i18n-ready");
        });
    });

    // Language toggle buttons.
    document.addEventListener("click", function (event) {
        var target = event.target.closest ? event.target.closest("[data-set-lang]") : null;
        if (target) setLang(target.getAttribute("data-set-lang"), true);
    });

    // Follow browser language changes while the visitor hasn't picked one.
    window.addEventListener("languagechange", function () {
        if (!savedLang()) apply(browserLang());
    });

    // Keep other open tabs in sync with a choice made here.
    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) apply(savedLang() || browserLang());
    });

    window.i18n = {
        t: t,
        set: function (lang) {
            setLang(lang, true);
        },
        get lang() {
            return current;
        },
    };
})();
