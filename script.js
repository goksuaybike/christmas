
/* =========================================
   1. ANILAR
========================================= */

const memories = [
    {
        id: 1,
        title: "İlk yılbaşımız",
        date: "31 Aralık 2024",
        photo: "images/memory-01.jpeg",
        letter: "İlk yılbaşımızı o zamanki yeni evimde kutlamıştık.\nHüseyincan'ı süslemiştim, bir şeyler yemiştik ve hediyeleşmiştik. Her şey o kadar güzeldi ki hala hatırlıyorum. ♥"
    },
    {
        id: 2,
        title: "Güzel Bir Gün",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-02.jpeg",
        letter: "Buraya ikinci anınıza ait mektubu yazabilirsin."
    },
    {
        id: 3,
        title: "Gülümseten Bir An",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-03.jpeg",
        letter: "Buraya üçüncü anınıza ait mektubu yazabilirsin."
    },
    {
        id: 4,
        title: "Küçük Mutluluklar",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-04.jpeg",
        letter: "Buraya dördüncü anınıza ait mektubu yazabilirsin."
    },
    {
        id: 5,
        title: "Unutulmaz Bir Gün",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-05.jpeg",
        letter: "Buraya beşinci anınıza ait mektubu yazabilirsin."
    },
    {
        id: 6,
        title: "Birlikte Daha Güzel",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-06.jpeg",
        letter: "Buraya altıncı anınıza ait mektubu yazabilirsin."
    },
    {
        id: 7,
        title: "En Sevdiğim Anlardan",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-07.jpeg",
        letter: "Buraya yedinci anınıza ait mektubu yazabilirsin."
    },
    {
        id: 8,
        title: "Bir Başka Hatıra",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-08.jpeg",
        letter: "Buraya sekizinci anınıza ait mektubu yazabilirsin."
    },
    {
        id: 9,
        title: "İyi ki Biz",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-09.jpeg",
        letter: "Buraya dokuzuncu anınıza ait mektubu yazabilirsin."
    },
    {
        id: 10,
        title: "Nice Anılara",
        date: "Birlikte olduğumuz bir gün",
        photo: "images/memory-10.jpeg",
        letter: "Buraya onuncu anınıza ait mektubu yazabilirsin."
    }
];


/* =========================================
   2. HTML ELEMANLARI
========================================= */

const home = document.getElementById("home");
const memoryExperience = document.getElementById("memoryExperience");
const envelopeScene = document.getElementById("envelopeScene");
const memoryCard = document.getElementById("memoryCard");

const memoryTitle = document.getElementById("memoryTitle");
const memoryPhoto = document.getElementById("memoryPhoto");
const memoryDate = document.getElementById("memoryDate");
const memoryLetter = document.getElementById("memoryLetter");

const normalLetter = document.getElementById("normalLetter");
const specialLetter = document.getElementById("specialLetter");

const backButton = document.getElementById("backButton");
const starMemory = document.getElementById("starMemory");

const ornamentsContainer = document.getElementById("ornaments");

const hisLetter = document.getElementById("hisLetter");
const saveLetterButton = document.getElementById("saveLetter");
const copyLetterButton = document.getElementById("copyLetter");
const saveMessage = document.getElementById("saveMessage");


/* =========================================
   3. AĞAÇ SÜSLERİNİ OLUŞTUR
========================================= */

const ornamentPositions = [
    [300, 145],
    [265, 205],
    [345, 225],
    [225, 285],
    [300, 315],
    [390, 350],
    [180, 390],
    [285, 445],
    [400, 475],
    [245, 520]
];

const ornamentColors = [
    "#E63946", // Canlı kırmızı
    "#FFD166", // Altın sarısı
    "#06D6A0", // Turkuaz yeşil
    "#F4A261", // Sıcak turuncu
    "#C77DFF", // Lila
    "#E0E1DD", // Gümüş
    "#D62828", // Bordo kırmızı
    "#48CAE4", // Buz mavisi
    "#F9C74F", // Parlak altın
    "#9B5DE5"  // Mor
];

function createOrnaments() {

    memories.forEach((memory, index) => {

        const positionIndex = ornamentPositions.length - 1 - index;
        const [x, y] = ornamentPositions[positionIndex];
        const color = ornamentColors[index];

        const ornament = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "g"
        );

        ornament.setAttribute("class", "ornament");
        ornament.setAttribute("tabindex", "0");
        ornament.setAttribute("role", "button");
        ornament.setAttribute("aria-label", memory.title);
        ornament.setAttribute("data-memory-id", memory.id);

        // Süsün ışık halkası
        const glow = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "circle"
        );

        glow.setAttribute("cx", x);
        glow.setAttribute("cy", y);
        glow.setAttribute("r", 23);
        glow.setAttribute("fill", color);
        glow.setAttribute("opacity", "0.25");
        glow.setAttribute("class", "ornament-glow");

        // Süsün ana gövdesi
        const ball = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "circle"
        );

        ball.setAttribute("cx", x);
        ball.setAttribute("cy", y);
        ball.setAttribute("r", 12);
        ball.setAttribute("fill", color);
        ball.setAttribute("stroke", "#f4dfad");
        ball.setAttribute("stroke-width", "1.5");

        // Işık yansıması
        const reflection = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "circle"
        );

        reflection.setAttribute("cx", x - 3);
        reflection.setAttribute("cy", y - 4);
        reflection.setAttribute("r", 3);
        reflection.setAttribute("fill", "#fff8dc");
        reflection.setAttribute("opacity", "0.8");

        // Süsün askısı
        const hanger = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        hanger.setAttribute("x1", x);
        hanger.setAttribute("y1", y - 12);
        hanger.setAttribute("x2", x);
        hanger.setAttribute("y2", y - 17);
        hanger.setAttribute("stroke", "#e6c77d");
        hanger.setAttribute("stroke-width", "2");

        ornament.appendChild(glow);
        ornament.appendChild(hanger);
        ornament.appendChild(ball);
        ornament.appendChild(reflection);

        ornament.addEventListener("click", () => {
            openMemory(memory);
        });

        ornament.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openMemory(memory);
            }
        });

        ornamentsContainer.appendChild(ornament);
    });
}

createOrnaments();


/* =========================================
   4. ANI SAYFASINI AÇ
========================================= */

function openMemory(memory, isSpecial = false) {

    // Ana sayfayı gizle
    home.style.opacity = "0";
    home.style.transform = "scale(0.97)";

    setTimeout(() => {

        home.style.display = "none";

        memoryExperience.style.display = "flex";

        requestAnimationFrame(() => {
            memoryExperience.classList.add("active");
        });

        // Önceki animasyonları sıfırla
        envelopeScene.classList.remove("opening", "hidden");
        memoryCard.classList.remove("visible");

        // Anı bilgilerini yerleştir
        memoryTitle.textContent = memory.title;
        memoryPhoto.src = memory.photo;
        memoryPhoto.alt = memory.title;
        memoryDate.textContent = memory.date;

        // Normal veya özel mektup
        normalLetter.hidden = isSpecial;
        specialLetter.hidden = !isSpecial;

        if (!isSpecial) {
            memoryLetter.textContent = memory.letter;
        }

        // Zarf animasyonu
        setTimeout(() => {
            envelopeScene.classList.add("opening");
        }, 350);

        // Zarf kaybolsun, anı kartı açılsın
        setTimeout(() => {

            envelopeScene.classList.add("hidden");

            setTimeout(() => {
                envelopeScene.style.display = "none";
                memoryCard.classList.add("visible");
            }, 550);

        }, 1700);

    }, 750);
}


/* =========================================
   5. YILDIZ - ÖZEL 11. ANI
========================================= */

function openStarMemory() {

    const specialMemory = {
        id: 11,
        title: "3. Yılbaşımız?",
        date: "Üçüncü yılbaşımıza...",
        photo: "images/memory-11.jpeg",
        letter: ""
    };

    openMemory(specialMemory, true);
}

starMemory.addEventListener("click", openStarMemory);

starMemory.addEventListener("keydown", (event) => {

    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openStarMemory();
    }

});


/* =========================================
   6. AĞACA GERİ DÖN
========================================= */

function goBack() {

    memoryCard.classList.remove("visible");

    setTimeout(() => {

        memoryExperience.classList.remove("active");

        setTimeout(() => {

            memoryExperience.style.display = "none";

            home.style.display = "flex";

            requestAnimationFrame(() => {
                home.style.opacity = "1";
                home.style.transform = "scale(1)";
            });

            // Bir sonraki açılış için zarfı sıfırla
            envelopeScene.style.display = "block";
            envelopeScene.classList.remove("opening", "hidden");

            memoryCard.classList.remove("visible");

        }, 650);

    }, 450);
}

backButton.addEventListener("click", goBack);


/* =========================================
   7. ÖZEL MEKTUBU KAYDET
========================================= */

const STORAGE_KEY = "ourChristmasLetter";

function loadSavedLetter() {

    const savedLetter = localStorage.getItem(STORAGE_KEY);

    if (savedLetter !== null) {
        hisLetter.value = savedLetter;
    }
}

loadSavedLetter();

saveLetterButton.addEventListener("click", () => {

    const letter = hisLetter.value.trim();

    if (!letter) {
        saveMessage.textContent = "Önce bana bir şeyler yazmalısın. ♥";
        return;
    }

    localStorage.setItem(STORAGE_KEY, letter);

    saveMessage.textContent = "Mektubun bu cihazda saklandı. ♥";

});

copyLetterButton.addEventListener("click", async () => {

    const letter = hisLetter.value.trim();

    if (!letter) {
        saveMessage.textContent = "Kopyalamak için önce mektubunu yazmalısın.";
        return;
    }

    try {

        await navigator.clipboard.writeText(letter);

        saveMessage.textContent = "Mektubun panoya kopyalandı. ♥";

    } catch (error) {

        saveMessage.textContent =
            "Kopyalama başarısız oldu. Metni seçip kendin kopyalayabilirsin.";

    }

});


/* =========================================
   8. KAR YAĞIŞI ANİMASYONU
========================================= */

const snowCanvas = document.getElementById("snow");
const ctx = snowCanvas.getContext("2d");

let snowflakes = [];

function resizeSnowCanvas() {

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    snowCanvas.width = window.innerWidth * pixelRatio;
    snowCanvas.height = window.innerHeight * pixelRatio;

    snowCanvas.style.width = window.innerWidth + "px";
    snowCanvas.style.height = window.innerHeight + "px";

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    createSnowflakes();
}

function createSnowflakes() {

    const amount = Math.min(
        Math.floor(window.innerWidth / 5),
        180
    );

    snowflakes = [];

    for (let i = 0; i < amount; i++) {

        snowflakes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 2.2 + 0.5,
            speed: Math.random() * 1.2 + 0.3,
            drift: Math.random() * 0.6 - 0.3,
            opacity: Math.random() * 0.65 + 0.2
        });

    }
}

function animateSnow() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    snowflakes.forEach((flake) => {

        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255, 250, 235, ${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speed;
        flake.x += flake.drift;

        if (flake.y > window.innerHeight + 5) {
            flake.y = -5;
            flake.x = Math.random() * window.innerWidth;
        }

        if (flake.x > window.innerWidth + 5) {
            flake.x = -5;
        }

        if (flake.x < -5) {
            flake.x = window.innerWidth + 5;
        }

    });

    requestAnimationFrame(animateSnow);
}

resizeSnowCanvas();

window.addEventListener("resize", resizeSnowCanvas);

animateSnow();


/* =========================================
   9. FOTOĞRAF YÜKLENME KONTROLÜ
========================================= */

memoryPhoto.addEventListener("error", () => {

    console.error(
        "Fotoğraf yüklenemedi. Dosya adını ve images klasörünü kontrol et:",
        memoryPhoto.src
    );

});


/* =========================================
   10. BAŞLANGIÇ
========================================= */

console.log("Yeni Yılımız sitesi hazır. ♥");
console.log("10 anı süsü oluşturuldu.");
console.log("Özel yıldız anısı hazır.");
