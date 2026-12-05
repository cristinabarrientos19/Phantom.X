
/* =========================================================
   PHANTOM X ULTIMATE
   SYSTEM ENGINE + NEXO + PHANTOM CORE + PX 3.6
   ========================================================= */

"use strict";


/* =========================================================
   01. SYSTEM CONFIGURATION
   ========================================================= */

const PHANTOM = {
    name: "PHANTOM X",
    version: "3.6",
    core: "3.0",
    status: "ONLINE"
};

const $ = selector => document.querySelector(selector);


/* =========================================================
   02. DOM ELEMENTS
   ========================================================= */

const UI = {
    sidebar: $("#sidebar"),
    overlay: $("#sidebar-overlay"),
    menu: $("#menu-toggle"),
    close: $("#close-sidebar"),
    title: $("#page-title"),

    clock: $("#clock"),
    date: $("#date"),

    nexoForm: $("#nexo-form"),
    nexoInput: $("#nexo-input"),
    nexoMessages: $("#nexo-messages"),

    securityInput: $("#security-input"),
    analyze: $("#analyze-btn"),
    securityResult: $("#security-result"),

    pxInput: $("#px-input"),
    pxOutput: $("#px-output"),
    encrypt: $("#encrypt-btn"),
    decrypt: $("#decrypt-btn"),
    copy: $("#copy-btn"),
    clear: $("#clear-btn"),

    alertList: $("#alert-list"),
    alertCount: $("#alert-count"),
    sidebarCount: $("#sidebar-alert-count"),
    clearAlerts: $("#clear-alerts"),
    notification: $("#notification-button")
};


/* =========================================================
   03. NAVIGATION ENGINE
   ========================================================= */

const titles = {
    dashboard: "CONTROL CENTER",
    nexo: "NEXO INTELLIGENCE",
    core: "PHANTOM CORE",
    translator: "PX TRANSLATOR 3.6",
    alerts: "ALERT CENTER",
    about: "ABOUT PHANTOM X"
};

function navigateTo(section) {

    if (!titles[section] || !document.getElementById(section)) {
        return;
    }

    document.querySelectorAll(".content-section")
        .forEach(item => item.classList.remove("active"));

    document.querySelectorAll(".nav-btn")
        .forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.section === section
            );
        });

    $("#" + section).classList.add("active");

    if (UI.title) {
        UI.title.textContent = titles[section];
    }

    closeMenu();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.querySelectorAll("[data-section]")
    .forEach(button => {

        button.addEventListener("click", () => {
            navigateTo(button.dataset.section);
        });

    });


/* =========================================================
   04. MOBILE MENU
   ========================================================= */

function openMenu() {
    UI.sidebar?.classList.add("open");
    UI.overlay?.classList.add("active");
}

function closeMenu() {
    UI.sidebar?.classList.remove("open");
    UI.overlay?.classList.remove("active");
}

UI.menu?.addEventListener("click", openMenu);
UI.close?.addEventListener("click", closeMenu);
UI.overlay?.addEventListener("click", closeMenu);


/* =========================================================
   05. CLOCK ENGINE
   ========================================================= */

function updateClock() {

    const now = new Date();

    if (UI.clock) {
        UI.clock.textContent =
            now.toLocaleTimeString("es-CO", {
                hour12: false
            });
    }

    if (UI.date) {
        UI.date.textContent =
            now.toLocaleDateString("es-CO", {
                weekday: "short",
                day: "2-digit",
                month: "short",
                year: "numeric"
            });
    }
}

updateClock();
setInterval(updateClock, 1000);


/* =========================================================
   06. ALERT ENGINE
   ========================================================= */

const AlertEngine = {

    alerts: [],

    add(message, type = "info") {

        this.alerts.unshift({
            id: Date.now() + Math.random(),
            message,
            type,
            date: new Date()
        });

        this.render();
    },

    render() {

        if (!UI.alertList) return;

        UI.alertList.replaceChildren();

        if (this.alerts.length === 0) {

            const empty = document.createElement("div");

            empty.className = "empty-message";
            empty.textContent = "No hay alertas registradas.";

            UI.alertList.appendChild(empty);

        } else {

            this.alerts.forEach(alert => {

                const item = document.createElement("div");
                item.className = `alert-item ${alert.type}`;

                const heading = document.createElement("strong");
                heading.textContent =
                    `${alert.type.toUpperCase()} / PHANTOM X`;

                const message = document.createElement("p");
                message.textContent = alert.message;

                const time = document.createElement("small");
                time.textContent =
                    alert.date.toLocaleTimeString("es-CO");

                item.append(heading, message, time);

                UI.alertList.appendChild(item);
            });
        }

        this.updateCount();
    },

    updateCount() {

        const count = this.alerts.length;

        if (UI.alertCount) {
            UI.alertCount.textContent =
                `${count} ALERT${count === 1 ? "" : "S"}`;
        }

        if (UI.sidebarCount) {
            UI.sidebarCount.textContent = count;
        }
    },

    clear() {
        this.alerts = [];
        this.render();
    }
};

UI.clearAlerts?.addEventListener("click", () => {
    AlertEngine.clear();
});

UI.notification?.addEventListener("click", () => {
    navigateTo("alerts");
});


/* =========================================================
   07. PHANTOM X 3.6
   OFFICIAL TRANSLATOR ENGINE
   ========================================================= */

const PhantomTranslator = (() => {

    const encodeTable = new Map();
    const decodeTable = new Map();

    function register(character, code) {

        encodeTable.set(character, code);
        decodeTable.set(code, character);
    }


    // UPPERCASE A-Z: 01-26

    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    [...uppercase].forEach((letter, index) => {
        register(
            letter,
            String(index + 1).padStart(2, "0")
        );
    });


    // LOWERCASE A-Z: 27-52

    const lowercase = "abcdefghijklmnopqrstuvwxyz";

    [...lowercase].forEach((letter, index) => {
        register(letter, String(index + 27));
    });


    // Ñ AND ñ

    register("Ñ", "53");
    register("ñ", "54");


    // NUMBERS

    const numbers = [
        "AK", "AB", "AC", "AD", "AE",
        "AF", "AG", "AH", "AI", "AJ"
    ];

    numbers.forEach((code, index) => {
        register(String(index), code);
    });


    // LOWERCASE ACCENTED VOWELS

    const accentedLower = {
        "á": "27^",
        "é": "64^",
        "í": "125^",
        "ó": "216^",
        "ú": "343^"
    };

    Object.entries(accentedLower).forEach(
        ([letter, code]) => register(letter, code)
    );


    // UPPERCASE ACCENTED VOWELS

    const accentedUpper = {
        "Á": "27^^",
        "É": "64^^",
        "Í": "125^^",
        "Ó": "216^^",
        "Ú": "343^^"
    };

    Object.entries(accentedUpper).forEach(
        ([letter, code]) => register(letter, code)
    );


    // ENCRYPTION

    function encrypt(text) {

        if (!text) return "";

        const words = text.split(/(\s+)/);

        return words.map(word => {

            if (/^\s+$/.test(word)) {
                return "/";
            }

            return [...word].map(character => {

                return encodeTable.get(character) ?? character;

            }).join("-");

        }).join("");
    }


    // DECRYPTION

    function decrypt(code) {

        if (!code) return "";

        const words = code.trim().split("/");

        return words.map(word => {

            const tokens = word.trim().split(/[-\s]+/);

            return tokens.map(token => {

                if (!token) return "";

                return decodeTable.get(token) ?? token;

            }).join("");

        }).join(" ");
    }


    return {
        encrypt,
        decrypt,
        encodeTable,
        decodeTable
    };

})();


/* =========================================================
   08. TRANSLATOR CONTROLS
   ========================================================= */

// ENCRYPT

UI.encrypt?.addEventListener("click", () => {

    const input = UI.pxInput.value;

    if (!input.trim()) {
        UI.pxOutput.value = "";
        return;
    }

    UI.pxOutput.value =
        PhantomTranslator.encrypt(input);

    AlertEngine.add(
        "Mensaje cifrado mediante PX 3.6.",
        "success"
    );

});


// DECRYPT

UI.decrypt?.addEventListener("click", () => {

    const input = UI.pxInput.value;

    if (!input.trim()) {
        UI.pxOutput.value = "";
        return;
    }

    UI.pxOutput.value =
        PhantomTranslator.decrypt(input);

    AlertEngine.add(
        "Código procesado mediante PX 3.6.",
        "success"
    );

});


// COPY

UI.copy?.addEventListener("click", async () => {

    const result = UI.pxOutput.value;

    if (!result) return;

    try {

        await navigator.clipboard.writeText(result);

        AlertEngine.add(
            "Resultado copiado correctamente.",
            "success"
        );

    } catch (error) {

        UI.pxOutput.select();

        try {
            const copied = document.execCommand("copy");

            if (copied) {
                AlertEngine.add(
                    "Resultado copiado.",
                    "success"
                );
            } else {
                AlertEngine.add(
                    "No se pudo copiar automáticamente.",
                    "warning"
                );
            }

        } catch {
            AlertEngine.add(
                "El navegador no permitió copiar.",
                "warning"
            );
        }
    }
});


// CLEAR

UI.clear?.addEventListener("click", () => {

    UI.pxInput.value = "";
    UI.pxOutput.value = "";

    AlertEngine.add(
        "Campos del traductor limpiados.",
        "info"
    );
});


/* =========================================================
   09. NEXO INTELLIGENCE ENGINE
   LOCAL INTERACTIVE ASSISTANT
   ========================================================= */

const NEXO = {

    version: "1.0",

    knowledge: [

        {
            keywords: ["hola", "buenas", "hey"],
            response:
                "¡Hola! Soy NEXO, el asistente de PHANTOM X. Estoy preparado para ayudarte."
        },

        {
            keywords: ["quien eres", "quién eres", "que eres"],
            response:
                "Soy NEXO, el módulo de inteligencia interactiva de PHANTOM X."
        },

        {
            keywords: ["phantom x", "sistema"],
            response:
                "PHANTOM X integra inteligencia NEXO, seguridad PHANTOM CORE y cifrado personalizado PX 3.6."
        },

        {
            keywords: ["traductor", "traducir", "cifrar", "descifrar"],
            response:
                "El módulo PX TRANSLATOR 3.6 permite cifrar y descifrar utilizando el alfabeto oficial de PHANTOM X."
        },

        {
            keywords: ["seguridad", "proteccion", "protección"],
            response:
                "PHANTOM CORE ofrece análisis locales de mensajes y notificaciones sobre posibles indicadores de riesgo."
        },

        {
            keywords: ["ayuda", "comandos"],
            response:
                "Puedo ayudarte con información sobre NEXO, PHANTOM CORE, PHANTOM X y su traductor."
        },

        {
            keywords: ["version", "versión"],
            response:
                "Estás utilizando PHANTOM X 3.6 con PHANTOM CORE 3.0 y NEXO en modo local."
        },

        {
            keywords: ["gracias"],
            response:
                "¡Con gusto! NEXO permanece disponible."
        },

        {
            keywords: ["adios", "adiós", "hasta luego"],
            response:
                "Conexión de conversación finalizada. Puedes volver a escribirme cuando quieras."
        }

    ],


    respond(message) {

        const text = message
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

        if (!text) {
            return "Escribe un mensaje para comenzar.";
        }

        const match = this.knowledge.find(item => {

            return item.keywords.some(keyword => {

                const normalized = keyword
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "");

                return text.includes(normalized);
            });

        });

        if (match) {
            return match.response;
        }

        return "He recibido tu mensaje. En esta versión funciono mediante una base de respuestas local. Para responder preguntas abiertas con inteligencia artificial necesitaremos conectar un modelo externo.";
    },


    addMessage(message, sender) {

        if (!UI.nexoMessages) return;

        const box = document.createElement("div");

        box.className =
            sender === "user"
                ? "user-message"
                : "bot-message";

        const label = document.createElement("span");

        label.className = "message-label";

        label.textContent =
            sender === "user" ? "OPERATOR" : "NEXO";

        const content = document.createElement("p");

        content.textContent = message;

        box.append(label, content);

        UI.nexoMessages.appendChild(box);

        UI.nexoMessages.scrollTop =
            UI.nexoMessages.scrollHeight;
    }

};


/* NEXO CHAT */

UI.nexoForm?.addEventListener("submit", event => {

    event.preventDefault();

    const message = UI.nexoInput.value.trim();

    if (!message) return;

    NEXO.addMessage(message, "user");

    UI.nexoInput.value = "";

    const response = NEXO.respond(message);

    NEXO.addMessage(response, "bot");

});


/* =========================================================
   10. PHANTOM CORE 3.0
   LOCAL TEXT ANALYSIS
   ========================================================= */

const PhantomCore = {

    analyze(message) {

        const text = message.trim();

        if (!text) {

            return {
                level: "info",
                title: "EMPTY INPUT",
                message: "Introduce un mensaje para analizar."
            };
        }

        const patterns = [
            {
                regex: /\b(password|contraseña|clave|api[_ -]?key|token|secret)\b/i,
                title: "SENSITIVE INFORMATION",
                message: "El texto contiene palabras relacionadas con credenciales o información sensible."
            },

            {
                regex: /\b(urgente|inmediatamente|ahora mismo|actua ya)\b/i,
                title: "URGENCY INDICATOR",
                message: "El texto contiene lenguaje de urgencia. Comprueba el contexto."
            },

            {
                regex: /\b(premio gratis|ganaste|haz clic|verifica tu cuenta)\b/i,
                title: "SUSPICIOUS MESSAGE",
                message: "El texto contiene expresiones frecuentes en mensajes engañosos. Verifica su procedencia."
            },

            {
                regex: /https?:\/\/[^\s]+/i,
                title: "URL DETECTED",
                message: "El mensaje contiene un enlace. Comprueba el dominio antes de abrirlo."
            }
        ];

        const findings = patterns.filter(item =>
            item.regex.test(text)
        );

        if (findings.length > 0) {

            return {
                level: "warning",
                title: findings[0].title,
                message: findings.map(item => item.message).join(" ")
            };
        }

        return {
            level: "success",
            title: "NO INDICATORS FOUND",
            message: "No se detectaron los indicadores básicos incluidos en este análisis. Esto no garantiza que el mensaje sea seguro."
        };
    },


    render(result) {

        if (!UI.securityResult) return;

        UI.securityResult.replaceChildren();

        const heading = document.createElement("strong");
        heading.textContent = result.title;

        const message = document.createElement("p");
        message.textContent = result.message;

        UI.securityResult.className =
            `result-box ${result.level}`;

        UI.securityResult.append(heading, message);
    }

};


/* CORE BUTTON */

UI.analyze?.addEventListener("click", () => {

    const message = UI.securityInput.value;

    const result = PhantomCore.analyze(message);

    PhantomCore.render(result);

    AlertEngine.add(
        `PHANTOM CORE: ${result.title}`,
        result.level === "warning" ? "warning" : "info"
    );

});


/* =========================================================
   11. SYSTEM INITIALIZATION
   ========================================================= */

function initializePhantom() {

    console.log(
        `%c ${PHANTOM.name} ${PHANTOM.version} `,
        "background:#101d2d;color:#65d6b0;font-size:18px;padding:10px;"
    );

    console.log("SYSTEM:", PHANTOM.status);
    console.log("NEXO: READY");
    console.log("PHANTOM CORE: READY");
    console.log("PX TRANSLATOR: READY");
    console.log("ALERT ENGINE: READY");

    AlertEngine.updateCount();

    AlertEngine.add(
        "PHANTOM X iniciado correctamente.",
        "success"
    );

}

initializePhantom();


/* =========================================================
   END OF PHANTOM X ULTIMATE
   ========================================================= */
