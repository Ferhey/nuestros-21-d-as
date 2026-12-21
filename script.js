// ===============================
// CONFIGURACIÓN DEL CALENDARIO
// ===============================

const calendar = document.getElementById("calendar");
// ===============================
// FECHA DEL CALENDARIO
// ===============================

// Fecha simulada para realizar pruebas.
const TEST_DATE = null;
// Cuando terminemos las pruebas, cambiaremos por:
// const TEST_DATE = null;

function getCurrentDate() {
    const date = TEST_DATE ? new Date(TEST_DATE) : new Date();
    date.setHours(0, 0, 0, 0);
    return date;
}
const gifts = {
   5: {
    type: "image",
    title: "Nuestra primera postal ♡",
    message: "",
    src: "assets/postal-dia-5.webp"
},
    6: {
    type: "image",
    title: "Una cena especial ❤️",
    message: "Esta noche la invitación corre por mi cuenta. ¡Tú solo tienes que elegir dónde!",
    src: "assets/cupon-dia-6.webp"
},

    7: {
    type: "link",
    title: "Un ramo para ti 🌷",
    message: "Porque hasta las flores más bonitas se quedan cortas para expresar cuánto te quiero.",
    src: "https://dangertesting.com/apps/link-bouquet-6a8990710eca?s=lilium-major-d9278f0bfad37e8c507da5c4abcfb2b2"
},
    8: {
    type: "image",
    title: "Un dibujo para ti ♡",
    message: "Un pequeño pedacito de mi imaginación, hecho para ti.",
    src: "assets/dibujo_dia8.jpg"
},
    9: {
    type: "pdf",
    title: "Mi mundo ❤️",
    message: "Hay sentimientos que no siempre consigo expresar hablando. Así que hoy decidí escribirlos para ti. Estas palabras son una pequeña parte de mi mundo, y quiero compartirlas contigo.",
    src: "assets/mi_mundo.pdf"
},
    10: {
    type: "video",
    title: "10 cosas que amo de ti ❤️",
    message: "Hoy quiero recordarte diez pequeñas y grandes razones por las que eres alguien tan especial para mí.",
    src: "assets/10cosas_cartavideo.mp4"
},
    11: {
    type: "image",
    title: "Un fondo para ti ♡",
    message: "Un pequeño detalle para acompañarte incluso cuando no estemos juntos.",
    src: "assets/fondo_dia11.jpg"
},
    12: {
    type: "image",
    title: "Una pequeña historia ♡",
    message: "Hay historias que merecen ser contadas... y esta es una de ellas.",
    src: "assets/comic_dia12.png"
},
    13: {
    type: "link",
    title: "Una carta para ti 💌",
    message: "Hay un sueño que quiero compartir contigo.",
    src: "assets/para_mi_amado_joaqu_n.html",
    buttonText: "Abrir mi carta 💌"
},
    14: {
    type: "gallery",
    title: "Nuestro pequeño universo ✨",
    message: "Dos momentos, dos constelaciones y una historia que sigue escribiéndose.",
    images: [
        "assets/constelacion_2023.jpg",
        "assets/constelacion_2026.jpg"
    ]
},
    15: {
    type: "link",
    title: "Una pequeña encuesta 💌",
    message: "Hay algunas preguntas que me gustaría hacerte. Responde con sinceridad... te estaré observando. 👀",
    src: "https://forms.gle/pJSuPRzyrEiVaAYg9",
    buttonText: "Responder la encuesta ❤️"
},
    16: {
    type: "pdf",
    title: "Una receta para compartir 🍰",
    message: "Porque algunas de las cosas más bonitas de la vida se disfrutan mejor juntos. Hoy te comparto una receta especial.",
    src: "assets/cheesecake_receta.pdf",
    buttonText: "Ver receta 🍰"
},
    17: {
        type: "audio",
        title: "Una historia para ti 🎧",
        message: "Hay historias que se disfrutan más cuando alguien nos las cuenta. Ponte cómodo y escucha.",
        src: "assets/el_mapache_y_la_luna.mp3"
},
    18: {
        type: "link",
        title: "Nuestro hogar 🏡",
        message: "Hay un lugar que todavía no existe, pero que ya imagino contigo.",
        src: "https://sites.google.com/d/13dn489yQ1Z9jcHIQHzSnkVRp98Qki15c/p/13HdVLBQUNXd3lBVFjcnD9OtlFyaFsWrM/edit?hl=es-US&pli=1&authuser=3",
        buttonText: "Abrir nuestra historia ♡"
},

    // ===============================
    // DÍA 19: VIDEO DE YOUTUBE
    // ===============================

    19: {
        type: "link",
        title: "Un pequeño video para ti 🎬",
        message: "Quiero compartir esto contigo.",
        src: "AQUÍ_VA_EL_ENLACE_DE_YOUTUBE",
        buttonText: "Ver video ❤️"
},
    20: {
        type: "image",
        title: "Tu regreso a casa 🎟️",
        message: "Tu destino siempre tendrá un lugar reservado junto a mí.",
        src: "assets/pase_regreso_a_casa.png"
},
    21: {
        type: "physical",
        title: "Una sorpresa para ti 🎁",
        message: "Tu primera sorpresa te espera en persona.",
        src: "assets/regalo_21.jpg"
},
    22: {
        type: "physical",
        title: "Otro pequeño regalo ❤️",
        message: "Porque todavía tengo algo más preparado para ti.",
        src: "assets/regalo_22.jpg"
},
    23: {
        type: "physical",
        title: "Una sorpresa más ✨",
        message: "Las sorpresas todavía no terminan.",
        src: "assets/regalo_23.jpg"
},
    24: {
        type: "physical",
        title: "Un regalo especial 🎄",
        message: "La Navidad está cerca y tengo algo para ti.",
        src: "assets/regalo_24.jpg"
},
    25: {
        type: "physical",
        title: "Nuestra última sorpresa ❤️",
        message: "Gracias por compartir conmigo estos pequeños días. Esta última sorpresa quiero entregártela en persona.",
        src: "assets/regalo_25.jpg"
    },  
};

// Distribución fija y desordenada de los 21 días
const daysOrder = [
    12, 5, 19, 8,
    23, 16, 10, 21,
    7, 14, 22, 18,
    11, 20, 6, 15,
    24, 17, 9, 25,
    13
];

// Tres estilos de cartas
const cardStyles = [
    {
        color: "burgundy",
        decoration: "✦",
        secondary: "❧"
    },
    {
        color: "cream",
        decoration: "❄",
        secondary: "✧"
    },
    {
        color: "pine",
        decoration: "✧",
        secondary: "♧"
    }
];
// ===============================
// BARRA DE PROGRESO NAVIDEÑA
// ===============================

const progressContainer = document.createElement("section");

progressContainer.id = "progress-container";

progressContainer.innerHTML = `
    <p id="progress-text">Nuestra cuenta regresiva navideña</p>

    <div class="progress-track">
        <div id="progress-bar"></div>
    </div>
`;

calendar.parentNode.insertBefore(progressContainer, calendar);


function updateProgress() {

    const today = getCurrentDate();

    const startDate = new Date(today.getFullYear(), 11, 5);
    const endDate = new Date(today.getFullYear(), 11, 25);

    let progress = (
        (today - startDate) /
        (endDate - startDate)
    ) * 100;

    progress = Math.max(0, Math.min(100, progress));

    document.getElementById("progress-bar").style.width =
        `${progress}%`;

    document.getElementById("progress-text").textContent =
        `Nuestra cuenta regresiva navideña · ${Math.round(progress)}%`;
}

updateProgress();
// ===============================
// REGISTRO DE CARTAS ABIERTAS
// ===============================

const OPENED_KEY = "adventCalendarOpened_v1";

let openedDays = [];

try {
    openedDays = JSON.parse(
        localStorage.getItem(OPENED_KEY) || "[]"
    );
} catch (error) {
    openedDays = [];
}

function saveOpenedDays() {
    localStorage.setItem(
        OPENED_KEY,
        JSON.stringify(openedDays)
    );
}

function markAsOpened(day) {

    if (!openedDays.includes(day)) {
        openedDays.push(day);
        saveOpenedDays();
    }

    const card = calendar.querySelector(`[data-day="${day}"]`);

    if (card) {
        card.classList.add("opened");
    }
}
// ===============================
// CREAR LAS CARTAS
// ===============================

const colorOrder = [
    "burgundy", "pine", "cream",
    "pine", "burgundy", "cream",
    "cream", "burgundy", "pine",
    "cream", "burgundy", "pine",
    "pine", "cream", "burgundy",
    "cream", "pine", "burgundy",
    "cream", "pine", "burgundy"
];

daysOrder.forEach((day, index) => {

    const button = document.createElement("button");

    const style = cardStyles.find(s => s.color === colorOrder[index]);

    button.classList.add("day-card", style.color);
    button.dataset.day = day;

    button.innerHTML = `
        <span class="card-decoration">
            ${style.decoration}
        </span>

        <span class="card-number">
            ${day}
        </span>

        <span class="card-secondary">
            ${style.secondary}
        </span>

        <span class="card-lock card-stamp stamp-${day % 3}">
            <span class="stamp-value">25</span>
            <span class="stamp-art">
                ${["❧", "✶", "♧"][day % 3]}
            </span>
            <span class="stamp-word">NOËL</span>
        </span>
    `;

    // Desbloqueo automático según la fecha

    const giftDate = new Date(2026, 11, day);
    giftDate.setHours(0, 0, 0, 0);

    if (getCurrentDate() < giftDate) {

        button.classList.add("locked");
        button.disabled = true;

    } else {

        button.classList.add("available");
        button.disabled = false;

        if (openedDays.includes(day)) {
            button.classList.add("opened");
        }
    }

    // Abrir la carta al tocarla

    button.addEventListener("click", () => {
        openGift(day);
    });

    calendar.appendChild(button);

});


// ===============================
// ABRIR UNA CARTA
// ===============================

// ===============================
// VENTANA UNIVERSAL DE REGALOS
// ===============================

function openGift(day) {

    const gift = gifts[day] || {
        type: "letter",
        title: "Una sorpresa para ti ❤️",
        message: "Esta sorpresa está esperando su momento."
    };

    markAsOpened(day);

    const title = document.getElementById("gift-title");
    const message = document.getElementById("gift-message");
    const content = document.getElementById("gift-content");

    title.textContent = gift.title;
    message.textContent = gift.message || "";

    // Limpiar el contenido anterior
    content.innerHTML = "";

    // ===============================
    // TIPO 1: CARTA
    // ===============================

    if (gift.type === "letter") {

        // El mensaje se muestra en el espacio principal.
    }

    // ===============================
    // TIPO 2: IMAGEN
    // ===============================

    else if (gift.type === "image") {

        const image = document.createElement("img");

        image.src = gift.src;
        image.alt = gift.title;
        image.classList.add("gift-image");

        content.appendChild(image);
    }
    // ===============================
    // TIPO 4: GALERÍA DE IMÁGENES
    // ===============================

    else if (gift.type === "gallery") {

        gift.images.forEach((src, index) => {

            const image = document.createElement("img");

            image.src = src;
            image.alt = `${gift.title} - Imagen ${index + 1}`;
            image.classList.add("gift-image");

            content.appendChild(image);
        });
    }
            // ===============================
    // TIPO: AUDIO
    // ===============================

    else if (gift.type === "audio") {

        const audio = document.createElement("audio");

        audio.controls = true;
        audio.preload = "metadata";
        audio.classList.add("gift-audio");

        const source = document.createElement("source");
        source.src = gift.src;
        source.type = "audio/mpeg";

        audio.appendChild(source);
        content.appendChild(audio);
    }
    // ===============================
    // TIPO 5: VIDEO
    // ===============================

    else if (gift.type === "video") {

        const video = document.createElement("video");

        video.classList.add("gift-video");
        video.controls = true;
        video.playsInline = true;

        const source = document.createElement("source");
        source.src = gift.src;
        source.type = "video/mp4";

        video.appendChild(source);
        content.appendChild(video);
    }

    // ===============================
    // TIPO 6: PLAYLIST
    // ===============================

    else if (gift.type === "playlist") {

        const player = document.createElement("iframe");

        player.classList.add("gift-iframe");
        player.src = gift.embedUrl;
        player.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
        player.loading = "lazy";

        content.appendChild(player);
    }
    // ===============================
    // TIPO 7: REGALO FÍSICO
    // ===============================

    else if (gift.type === "physical") {

        if (gift.src) {
            const image = document.createElement("img");

            image.src = gift.src;
            image.alt = gift.title;
            image.classList.add("gift-image");

            content.appendChild(image);
        }

        const illustration = document.createElement("div");
        illustration.classList.add("physical-gift-illustration");
        illustration.textContent = "🎁";

        const subtitle = document.createElement("h3");
        subtitle.textContent = "Una sorpresa fuera de la pantalla";

        const instruction = document.createElement("p");
        instruction.classList.add("physical-gift-instruction");
        instruction.textContent = gift.instruction ||
            "Esta sorpresa te espera en persona. ❤️";

        content.appendChild(illustration);
        content.appendChild(subtitle);
        content.appendChild(instruction);
    }

    // ===============================
    // TIPO 8: PDF
    // ===============================

    else if (gift.type === "pdf") {

        const poemButton = document.createElement("a");

        poemButton.classList.add("gift-link-button");
        poemButton.href = gift.src;
        poemButton.target = "_blank";
        poemButton.rel = "noopener noreferrer";
        poemButton.textContent = gift.buttonText || "Abrir documento ♡";

        content.appendChild(poemButton);
    }

    // ===============================
    // TIPO 9: ENLACE
    // ===============================

    else if (gift.type === "link") {

        const linkButton = document.createElement("a");

        linkButton.classList.add("gift-link-button");
        linkButton.href = gift.src;
        linkButton.target = "_blank";
        linkButton.rel = "noopener noreferrer";
        linkButton.textContent = gift.buttonText || "Abrir mi regalo ❤️";

        content.appendChild(linkButton);
    }
    document.getElementById("gift-modal").classList.remove("hidden");
}
// ===============================
// CERRAR LA CARTA
// ===============================

document.getElementById("close-modal").addEventListener("click", () => {

    document.getElementById("gift-modal").classList.add("hidden");

});

// ===============================
// MÚSICA DE FONDO
// ===============================

const backgroundMusic = document.getElementById("background-music");
const musicButton = document.getElementById("toggle-music");

// Iniciar música al tocar el moño
function startMusic() {

    backgroundMusic.volume = 0.35;

    backgroundMusic.play().then(() => {

        musicButton.textContent = "♫";
        musicButton.setAttribute("aria-label", "Pausar música");

    }).catch((error) => {

        console.log("No se pudo iniciar la música:", error);

    });

}

// Botón para pausar y reanudar
musicButton.addEventListener("click", () => {

    if (backgroundMusic.paused) {

        backgroundMusic.play();

        musicButton.textContent = "♫";
        musicButton.setAttribute("aria-label", "Pausar música");

    } else {

        backgroundMusic.pause();

        musicButton.textContent = "♪";
        musicButton.setAttribute("aria-label", "Reproducir música");

    }

});

// ===============================
// ABRIR EL REGALO DE BIENVENIDA
// ===============================

const openGiftButton = document.getElementById("open-gift");
const introScreen = document.getElementById("intro-screen");
const calendarScreen = document.getElementById("calendar-screen");
const giftBox = document.querySelector(".gift-box");

openGiftButton.addEventListener("click", function () {

    // Comenzar música
    startMusic();

    // Animación del regalo
    giftBox.classList.add("unwrapping");

    setTimeout(function () {

        introScreen.classList.add("opened");
        calendarScreen.classList.remove("hidden");

    }, 850);

});
