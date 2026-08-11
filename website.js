document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // NEXUS BOT CONFIG
    // ==========================================

    const CONFIG = {
        botInvite:
            "https://discord.com/oauth2/authorize?client_id=1530755162996609114",

        discord:
            "https://discord.gg/GQpbjEhsRV",

        stats: {
            servers: 1248,
            users: 324782,
            ping: 32,
            uptime: "24 Tage"
        }
    };


    // ==========================================
    // PAGE
    // ==========================================

    document.body.innerHTML = "";


    // ==========================================
    // DESIGN
    // ==========================================

    const style = document.createElement("style");

    style.textContent = `

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            background:
                radial-gradient(
                    circle at top,
                    #21134d 0%,
                    #0d0d1a 45%
                );

            color: white;
            min-height: 100vh;
        }

        /* NAVBAR */

        nav {
            position: sticky;
            top: 0;
            z-index: 1000;

            display: flex;
            justify-content: space-between;
            align-items: center;

            padding: 18px 7%;

            background: rgba(13,13,26,0.9);
            backdrop-filter: blur(15px);

            border-bottom: 1px solid rgba(138,92,255,0.15);
        }

        .logo {
            font-size: 28px;
            font-weight: 800;
            color: #8a5cff;
        }

        .nav-links {
            display: flex;
            gap: 25px;
        }

        .nav-links a {
            color: #ddd;
            text-decoration: none;
            transition: 0.2s;
        }

        .nav-links a:hover {
            color: #8a5cff;
        }

        /* HERO */

        .hero {
            min-height: 700px;

            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            text-align: center;

            padding: 100px 20px;
        }

        .badge {
            padding: 8px 16px;
            border-radius: 50px;

            background: rgba(138,92,255,0.12);
            border: 1px solid rgba(138,92,255,0.4);

            color: #b99cff;
            margin-bottom: 25px;
        }

        .hero h1 {
            font-size: clamp(55px, 9vw, 100px);
            font-weight: 900;

            background: linear-gradient(
                90deg,
                #8a5cff,
                #c6b2ff
            );

            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .hero h2 {
            margin-top: 10px;
            font-size: 28px;
        }

        .hero p {
            max-width: 700px;

            margin-top: 20px;

            color: #aaa;
            font-size: 20px;
            line-height: 1.6;
        }

        .buttons {
            display: flex;
            gap: 15px;
            margin-top: 35px;
            flex-wrap: wrap;
            justify-content: center;
        }

        .btn {
            padding: 15px 28px;

            border-radius: 10px;

            text-decoration: none;
            font-weight: bold;

            transition: 0.2s;
        }

        .primary {
            background: #8a5cff;
            color: white;
            box-shadow:
                0 0 30px rgba(138,92,255,0.3);
        }

        .primary:hover {
            transform: translateY(-3px);
            background: #7445e8;
        }

        .secondary {
            border: 1px solid #8a5cff;
            color: white;
        }

        .secondary:hover {
            background: rgba(138,92,255,0.15);
        }

        /* STATS */

        section {
            padding: 80px 7%;
        }

        .section-title {
            text-align: center;
            font-size: 38px;
            margin-bottom: 45px;
        }

        .stats {
            display: grid;

            grid-template-columns:
                repeat(auto-fit, minmax(220px, 1fr));

            gap: 20px;
        }

        .card {
            padding: 35px;

            text-align: center;

            background: rgba(21,21,43,0.8);

            border:
                1px solid rgba(138,92,255,0.12);

            border-radius: 18px;

            transition: 0.2s;
        }

        .card:hover {
            transform: translateY(-5px);

            border-color:
                rgba(138,92,255,0.4);
        }

        .card h3 {
            font-size: 42px;
            color: #8a5cff;
        }

        .card p {
            margin-top: 8px;
            color: #aaa;
        }

        /* FEATURES */

        .features {
            display: grid;

            grid-template-columns:
                repeat(auto-fit, minmax(250px, 1fr));

            gap: 20px;
        }

        .feature {
            padding: 30px;

            background: #15152b;

            border-radius: 18px;

            border:
                1px solid rgba(138,92,255,0.1);

            transition: 0.2s;
        }

        .feature:hover {
            transform: translateY(-6px);

            box-shadow:
                0 15px 40px rgba(0,0,0,0.3);
        }

        .feature-icon {
            font-size: 35px;
            margin-bottom: 15px;
        }

        .feature h3 {
            margin-bottom: 10px;
        }

        .feature p {
            color: #aaa;
            line-height: 1.5;
        }

        /* CTA */

        .cta {
            text-align: center;
        }

        .cta-box {
            padding: 70px 30px;

            border-radius: 25px;

            background:
                linear-gradient(
                    135deg,
                    #21134d,
                    #15152b
                );

            border:
                1px solid rgba(138,92,255,0.25);
        }

        .cta-box h2 {
            font-size: 42px;
        }

        .cta-box p {
            margin-top: 15px;
            color: #aaa;
        }

        /* FOOTER */

        footer {
            padding: 30px;
            text-align: center;

            background: #090911;

            color: #777;
        }

        /* MOBILE */

        @media(max-width: 700px) {

            nav {
                flex-direction: column;
                gap: 15px;
            }

            .nav-links {
                gap: 12px;
                flex-wrap: wrap;
                justify-content: center;
            }

            .hero {
                min-height: 600px;
            }

            section {
                padding: 60px 20px;
            }

        }

    `;

    document.head.appendChild(style);


    // ==========================================
    // NAVIGATION
    // ==========================================

    const nav = document.createElement("nav");

    nav.innerHTML = `

        <div class="logo">
            Nexus Bot
        </div>

        <div class="nav-links">

            <a href="#start">
                Startseite
            </a>

            <a href="#features">
                Funktionen
            </a>

            <a href="#stats">
                Statistiken
            </a>

            <a href="${CONFIG.discord}">
                Support
            </a>

        </div>

    `;

    document.body.appendChild(nav);


    // ==========================================
    // HERO
    // ==========================================

    const hero = document.createElement("section");

    hero.className = "hero";
    hero.id = "start";

    hero.innerHTML = `

        <div class="badge">
            🟣 Moderner Discord Bot
        </div>

        <h1>NEXUS</h1>

        <h2>Dein Discord. Deine Kontrolle.</h2>

        <p>
            Nexus Bot vereint Moderation, Sicherheit,
            Tickets, Logs, Serververwaltung, Level,
            Economy und Fun in einem modernen Discord Bot.
        </p>

        <div class="buttons">

            <a
                href="${CONFIG.botInvite}"
                class="btn primary"
            >
                🤖 Nexus Bot einladen
            </a>

            <a
                href="${CONFIG.discord}"
                class="btn secondary"
            >
                💬 Support
            </a>

        </div>

    `;

    document.body.appendChild(hero);


    // ==========================================
    // STATISTICS
    // ==========================================

    const statsSection = document.createElement("section");

    statsSection.id = "stats";

    statsSection.innerHTML = `

        <h2 class="section-title">
            📊 Nexus Statistiken
        </h2>

        <div class="stats">

            <div class="card">
                <h3>${CONFIG.stats.servers.toLocaleString("de-DE")}</h3>
                <p>Server</p>
            </div>

            <div class="card">
                <h3>${CONFIG.stats.users.toLocaleString("de-DE")}</h3>
                <p>Nutzer</p>
            </div>

            <div class="card">
                <h3>${CONFIG.stats.ping}ms</h3>
                <p>Ping</p>
            </div>

            <div class="card">
                <h3>${CONFIG.stats.uptime}</h3>
                <p>Uptime</p>
            </div>

        </div>

    `;

    document.body.appendChild(statsSection);


    // ==========================================
    // FEATURES
    // ==========================================

    const featuresSection = document.createElement("section");

    featuresSection.id = "features";

    featuresSection.innerHTML = `

        <h2 class="section-title">
            ⚡ Funktionen
        </h2>

        <div class="features"></div>

    `;

    const featureContainer =
        featuresSection.querySelector(".features");


    const features = [

        {
            icon: "🛡️",
            title: "Moderation & Sicherheit",
            text:
                "Schütze deinen Discord mit Warns, Kicks, Bans, Mutes und weiteren Moderationsfunktionen."
        },

        {
            icon: "🎫",
            title: "Tickets & Support",
            text:
                "Modernes Ticketsystem für Support, Bewerbungen und interne Anliegen."
        },

        {
            icon: "📜",
            title: "Logs",
            text:
                "Behalte wichtige Server-Ereignisse mit übersichtlichen Logs im Blick."
        },

        {
            icon: "⚙️",
            title: "Serververwaltung",
            text:
                "Verwalte deinen Server mit praktischen Administrations- und Utility-Befehlen."
        },

        {
            icon: "🏆",
            title: "Levelsystem",
            text:
                "Belohne aktive Mitglieder mit XP, Leveln und Ranglisten."
        },

        {
            icon: "💰",
            title: "Economy",
            text:
                "Eine eigene virtuelle Wirtschaft mit Geld, Belohnungen und verschiedenen Möglichkeiten."
        },

        {
            icon: "🎮",
            title: "Fun",
            text:
                "Unterhaltung für deine Community mit verschiedenen Fun-Befehlen."
        },

        {
            icon: "🤖",
            title: "Automatisierung",
            text:
                "Automatisiere wiederkehrende Aufgaben und erleichtere die Verwaltung deines Servers."
        }

    ];


    features.forEach(feature => {

        const element =
            document.createElement("div");

        element.className = "feature";

        element.innerHTML = `

            <div class="feature-icon">
                ${feature.icon}
            </div>

            <h3>
                ${feature.title}
            </h3>

            <p>
                ${feature.text}
            </p>

        `;

        featureContainer.appendChild(element);

    });

    document.body.appendChild(featuresSection);


    // ==========================================
    // INVITE CTA
    // ==========================================

    const cta = document.createElement("section");

    cta.className = "cta";

    cta.innerHTML = `

        <div class="cta-box">

            <h2>
                🚀 Bereit für Nexus?
            </h2>

            <p>
                Füge Nexus Bot jetzt deinem Discord-Server hinzu.
            </p>

            <div class="buttons">

                <a
                    href="${CONFIG.botInvite}"
                    class="btn primary"
                >
                    🤖 Bot einladen
                </a>

                <a
                    href="${CONFIG.discord}"
                    class="btn secondary"
                >
                    🎫 Support öffnen
                </a>

            </div>

        </div>

    `;

    document.body.appendChild(cta);


    // ==========================================
    // FOOTER
    // ==========================================

    const footer = document.createElement("footer");

    footer.innerHTML = `

        © 2026 Nexus Bot

        <br>

        Alle Rechte vorbehalten.

    `;

    document.body.appendChild(footer);


    // ==========================================
    // TITLE
    // ==========================================

    document.title =
        "Nexus Bot | Der moderne Discord Bot";

});