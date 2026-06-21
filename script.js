document.addEventListener('DOMContentLoaded', () => {
    // Setup Reveal Observer
    const revealOptions = {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    };

    function toggleContact() {

        document
            .getElementById("contactPopup")
            .classList.toggle("show");

    }

    const butterfly = document.querySelector(".butterfly");

    let mouseX = 0;
    let mouseY = 0;

    let x = 0;
    let y = 0;

    document.addEventListener("mousemove", e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateButterfly() {

        x += (mouseX - x) * 0.15;
        y += (mouseY - y) * 0.15;

        butterfly.style.left = x + "px";
        butterfly.style.top = y + "px";

        requestAnimationFrame(animateButterfly);
    }

    animateButterfly();
    document.addEventListener("mousemove", e => {
        bird.style.left = e.clientX + "px";
        bird.style.top = e.clientY + "px";
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, revealOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // DOM elements for celestial changes
    const masterBody = document.getElementById('master-body');
    const skySimulator = document.getElementById('sky-simulator');
    const sunWrap = document.getElementById('sun-body-wrap');
    const moonWrap = document.getElementById('moon-body-wrap');
    const moonlightAurora = document.getElementById('moonlight-aurora');
    const starLayerDeck = document.getElementById('star-layer-deck');
    const cloudContainer = document.getElementById('cloud-container-deck');

    // Dynamic Elements for Adaptive UI Coloring
    const headerLogo = document.getElementById('header-logo');
    const headerSpan = document.getElementById('header-span');
    const navUl = document.getElementById('nav-ul');
    const heroTag = document.getElementById('hero-tag');
    const heroH2 = document.getElementById('hero-h2');
    const heroH2Span = document.getElementById('hero-h2-span');
    const heroP = document.getElementById('hero-p');
    const ctaButton = document.getElementById('cta-button');
    const secButton = document.getElementById('sec-button');

    const skillsSub = document.getElementById('skills-sub');
    const skillsTitle = document.getElementById('skills-title');
    const cardH1 = document.getElementById('card-h-1');
    const cardH2 = document.getElementById('card-h-2');
    const cardH3 = document.getElementById('card-h-3');
    const cardH4 = document.getElementById('card-h-4');
    const cardL1 = document.getElementById('card-list-1');
    const cardL2 = document.getElementById('card-list-2');
    const cardL3 = document.getElementById('card-list-3');
    const cardL4 = document.getElementById('card-list-4');

    const projSub = document.getElementById('proj-sub');
    const projTitle = document.getElementById('proj-title');
    const pTitle1 = document.getElementById('p-title-1');
    const pTitle2 = document.getElementById('p-title-2');
    const pTitle3 = document.getElementById('p-title-3');
    const pDesc1 = document.getElementById('p-desc-1');
    const pDesc2 = document.getElementById('p-desc-2');
    const pDesc3 = document.getElementById('p-desc-3');
    const pTech1 = document.getElementById('p-tech-1');
    const pTech2 = document.getElementById('p-tech-2');
    const pTech3 = document.getElementById('p-tech-3');

    const expSub = document.getElementById('exp-sub');
    const expTitle = document.getElementById('exp-title');
    const expCardH1 = document.getElementById('exp-card-h1');
    const expCardH2 = document.getElementById('exp-card-h2');
    const expCardDate1 = document.getElementById('exp-card-date1');
    const expCardDate2 = document.getElementById('exp-card-date2');
    const expCardCompany1 = document.getElementById('exp-card-company1');
    const expCardCompany2 = document.getElementById('exp-card-company2');
    const expCardDesc1 = document.getElementById('exp-card-desc1');
    const expCardDesc2 = document.getElementById('exp-card-desc2');

    const eduSub = document.getElementById('edu-sub');
    const eduTitle = document.getElementById('edu-title');
    const eduCardH1 = document.getElementById('edu-card-h1');
    const eduCardH2 = document.getElementById('edu-card-h2');
    const eduCardDate1 = document.getElementById('edu-card-date1');
    const eduCardDate2 = document.getElementById('edu-card-date2');
    const eduCardSchool1 = document.getElementById('edu-card-school1');
    const eduCardSchool2 = document.getElementById('edu-card-school2');
    const eduCardGrade1 = document.getElementById('edu-card-grade1');
    const eduCardGrade2 = document.getElementById('edu-card-grade2');

    const certSub = document.getElementById('cert-sub');
    const certTitle = document.getElementById('cert-title');
    const certPDeck = document.getElementById('cert-p-deck');
    const certPBold = document.getElementById('cert-p-bold');

    /* --- THE CELESTIAL TRANSITION ENGINE --- */
    function runCelestialJourney() {

        const scrollRatio =
            window.scrollY /
            (document.documentElement.scrollHeight - window.innerHeight);

        let sky1, sky2, sky3;
        let starryNightMode = false;

        /* ---------- ORBIT SETTINGS ---------- */

        const orbitRadius =
            Math.max(window.innerWidth, window.innerHeight) * 0.55;

        const centerX =
            window.innerWidth * 0.5;

        const centerY =
            window.innerHeight * 1.15;

        /* ---------- SUN ORBIT ---------- */

        if (scrollRatio <= 0.75) {

            const sunProgress =
                scrollRatio / 0.75;

            const sunAngle =
                Math.PI - (sunProgress * Math.PI);

            const sunX =
                centerX +
                orbitRadius * Math.cos(sunAngle);

            const sunY =
                centerY -
                orbitRadius * Math.sin(sunAngle);

            sunWrap.style.left = `${sunX}px`;
            sunWrap.style.top = `${sunY}px`;

            sunWrap.style.transform =
                "translate(-50%, -50%)";

            sunWrap.style.opacity = 1;

        } else {
            sunWrap.style.opacity = 0;
        }

        /* ---------- MOON ORBIT ---------- */

        if (scrollRatio >= 0.75) {

            const moonProgress =
                (scrollRatio - 0.75) / 0.25;

            const moonAngle =
                moonProgress * Math.PI;

            const moonX =
                centerX +
                orbitRadius * Math.cos(moonAngle);

            const moonY =
                centerY -
                orbitRadius * Math.sin(moonAngle);

            moonWrap.style.left = `${moonX}px`;
            moonWrap.style.top = `${moonY}px`;

            moonWrap.style.transform =
                "translate(-50%, -50%)";

            moonWrap.style.opacity = 1;

        } else {
            moonWrap.style.opacity = 0;
        }

        /* ---------- SKY TRANSITIONS ---------- */

        if (scrollRatio < 0.30) {

            // MORNING
            const factor = scrollRatio / 0.30;

            sky1 = interpolateSkyColor("#0f2b5c", "#1e3a8a", factor);
            sky2 = interpolateSkyColor("#3b82f6", "#3b82f6", factor);
            sky3 = interpolateSkyColor("#93c5fd", "#bae6fd", factor);

            cloudContainer.style.opacity = 1 - factor;
            moonlightAurora.style.opacity = 0;
            starLayerDeck.style.opacity = 0;

            starryNightMode = false;
        }

        else if (scrollRatio < 0.75) {

            // AFTERNOON → EVENING
            const factor = (scrollRatio - 0.30) / 0.45;

            sky1 = interpolateSkyColor("#1e3a8a", "#4c1d95", factor);
            sky2 = interpolateSkyColor("#3b82f6", "#881337", factor);
            sky3 = interpolateSkyColor("#bae6fd", "#b45309", factor);

            cloudContainer.style.opacity = 0;
            moonlightAurora.style.opacity = 0;

            // stars slowly appear
            starLayerDeck.style.opacity = factor * 0.25;

            starryNightMode = false;
        }

        else {

            // EVENING → NIGHT (VERY SMOOTH)
            const factor = (scrollRatio - 0.75) / 0.25;

            sky1 = interpolateSkyColor("#4c1d95", "#020105", factor);
            sky2 = interpolateSkyColor("#881337", "#05030a", factor);
            sky3 = interpolateSkyColor("#b45309", "#0b132b", factor);

            moonlightAurora.style.opacity = factor;
            starLayerDeck.style.opacity = 0.25 + factor * 0.75;

            starryNightMode = true;
        }
        skySimulator.style.background =
            `linear-gradient(to bottom,
        ${sky1} 0%,
        ${sky2} 50%,
        ${sky3} 100%)`;

        if (starryNightMode) {

            masterBody.classList.add('night-theme');
            masterBody.style.color = '#f1f5f9';

        } else {

            masterBody.classList.remove('night-theme');
            masterBody.style.color = '#1e293b';
        }
    }

    // Helper functions
    function interpolateSkyColor(col1, col2, factor) {
        const parsed1 = parseHexToRGB(col1);
        const parsed2 = parseHexToRGB(col2);
        const r = Math.round(parsed1.r + (parsed2.r - parsed1.r) * factor);
        const g = Math.round(parsed1.g + (parsed2.g - parsed1.g) * factor);
        const b = Math.round(parsed1.b + (parsed2.b - parsed1.b) * factor);
        return `rgb(${r}, ${g}, ${b})`;
    }

    function parseHexToRGB(hex) {
        const cleanHex = hex.replace('#', '');
        return { r: parseInt(cleanHex.substring(0, 2), 16), g: parseInt(cleanHex.substring(2, 4), 16), b: parseInt(cleanHex.substring(4, 6), 16) };
    }

    window.addEventListener('scroll', runCelestialJourney, { passive: true });
    runCelestialJourney();

    /* --- IMMERSIVE CLOUDS GENERATION (MORNING SKIES) --- */
    const cloudCount = 10;

    function buildVolumetricClouds() {
        cloudContainer.innerHTML = '';
        for (let i = 0; i < cloudCount; i++) {
            const cloud = document.createElement('div');
            cloud.className = 'puffy-cloud';

            let size, speed, blur, opacity, zIndex, topPos;

            if (i < 3) {
                // Foreground layer (Large, fast, closer)
                size = Math.random() * 150 + 340;
                speed = Math.random() * 40 + 45;
                blur = Math.random() * 10 + 15;
                opacity = 0.35;
                zIndex = -6;
                topPos = Math.random() * 40 + 40;
            } else if (i < 7) {
                // Midground layer
                size = Math.random() * 100 + 200;
                speed = Math.random() * 60 + 80;
                blur = Math.random() * 4 + 6;
                opacity = 0.65;
                zIndex = -7;
                topPos = Math.random() * 45 + 15;
            } else {
                // Background layer (Slow, small, distant)
                size = Math.random() * 60 + 90;
                speed = Math.random() * 80 + 150;
                blur = Math.random() * 2 + 3;
                opacity = 0.85;
                zIndex = -8;
                topPos = Math.random() * 30 + 5;
            }

            cloud.style.width = `${size}px`;
            cloud.style.height = `${size * 0.38}px`;
            cloud.style.top = `${topPos}%`;
            cloud.style.left = `${Math.random() * 100}%`;
            cloud.style.filter = `blur(${blur}px)`;
            cloud.style.opacity = opacity;
            cloud.style.zIndex = zIndex;
            cloud.style.animationDuration = `${speed}s`;
            cloud.style.animationDelay = `-${Math.random() * speed}s`;

            cloudContainer.appendChild(cloud);
        }
    }
    buildVolumetricClouds();

    /* --- FLICKERING STARFIELD LAYER --- */
    const starDensity = 120;

    function buildStarfield() {
        starLayerDeck.innerHTML = '';
        for (let i = 0; i < starDensity; i++) {
            const star = document.createElement('div');
            star.style.position = 'absolute';
            star.style.width = `${Math.random() * 2 + 1}px`;
            star.style.height = star.style.width;
            star.style.background = '#ffffff';
            star.style.borderRadius = '50%';
            star.style.top = `${Math.random() * 100}%`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.opacity = Math.random() * 0.8 + 0.2;
            starLayerDeck.appendChild(star);
        }
    }
    buildStarfield();

    // Split name into individual hoverable letters
    const nameVal = "Rutuja Mehkarkar";
    const nameContainer = document.getElementById('interactive-name');

    nameVal.split("").forEach((char) => {
        const letter = document.createElement('span');
        letter.className = 'sunset-letter';
        if (char === " ") {
            letter.innerHTML = "&nbsp;";
            letter.style.marginRight = "1.5rem";
        } else {
            letter.innerText = char;
        }
        nameContainer.appendChild(letter);
    });

    // Communication HUD Controls
    const icon = document.getElementById('hub-icon');
    const panel = document.getElementById('hub-panel');
    const callBox = document.getElementById('call-box');
    const terminalBox = document.getElementById('terminal-box');

    function openHub() {
        icon.style.display = 'none';
        panel.style.display = 'flex';
    }

    function closeHub() {
        panel.style.display = 'none';
        icon.style.display = 'flex';
        callBox.style.display = 'block';
        terminalBox.style.display = 'none';
        terminalBox.innerHTML = '';
    }

    function connectStream() {
        callBox.style.display = 'none';
        terminalBox.style.display = 'block';

        const lines = [
            "Negotiating connection protocols...",
            "Signal Accepted.",
            "Hiring System: Welcome, Rutuja.",
            "Hiring System: Great full-stack credentials.",
            "Hiring System: Requesting profile summary...",
            "Email: rutujamehkarkar04@gmail.com",
            "Mobile: +91 9136570847",
            "Terminating diagnostic stream."
        ];

        let lineIndex = 0;
        function runInteractiveTyping() {
            if (lineIndex < lines.length) {
                terminalBox.innerHTML += `> ${lines[lineIndex]}<br>`;
                terminalBox.scrollTop = terminalBox.scrollHeight;
                lineIndex++;
                setTimeout(runInteractiveTyping, 750);
            }
        }
        runInteractiveTyping();
    }

    // ... (Add buildVolumetricClouds, buildStarfield, and Hub functions here)
});

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    }
    else {
        nav.classList.remove("scrolled");
    }

});
let progress = Math.min(scrollY / document.body.scrollHeight, 1);

if (progress < .25) {
    // Morning
}
else if (progress < .5) {
    // Afternoon
}
else if (progress < .75) {
    // Evening
}
else {
    // Night
}
