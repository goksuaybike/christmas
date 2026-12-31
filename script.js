"use strict";

/* =====================================================
   1. MEKTUPLAR  —  düzenlemek istediğin her şey burada
   date: ""  boş bırakılırsa "Bizden bir gün" yazar.
   Örnek:    date: "14 Şubat 2025"
   letter içinde paragrafları boş satırla ayır.
===================================================== */

const SIGNATURE = "Seni çok seven ben ♥";

const memories = [
    {
        title: "İlk Yılbaşımız",
        feeling: "ilk anımız",
        date: "31 Aralık 2024",
        photo: "memory-01.jpeg",
        letter: `İlk yılbaşımızı o zamanki yeni evimde kutlamıştık. Hüseyincan'ı süslemiştim, bir şeyler yemiş, hediyeleşmiştik.

Anlatınca kulağa sade geliyor, biliyorum. Ama ben o geceyi hâlâ bütün sıcaklığıyla hatırlıyorum. Çünkü ilk defa yeni yıla girerken başka bir yerde olmayı hiç istemedim.

Belki sen ayrıntıları benden farklı hatırlıyorsundur. Bir gün bana kendi anlattığın hâlini de dinlet.`
    },
    {
        title: "Yanağındaki Yerim",
        feeling: "ikinci yılbaşımız",
        date: "31 Aralık 2025",
        photo: "memory-02.jpeg",
        letter: `Senin yanağında yerimi bulduğum ikinci yılbaşımızdı. Bu kez kutlamamızın adresi EspressoLab'di. Birlikte kahve içip tatlı yemiştik.

Belki dışarıdan bakınca küçücük bir yılbaşı planı gibi görünüyor ama benim için o günün güzelliği tam da buydu. Yanımda sen vardın; kahvemiz, tatlımız ve birlikte geçirdiğimiz birkaç güzel saat...

Bir yıl daha seninle bitirmiş olmak, yeni yıla yine yan yana girmek çok güzeldi. Umarım böyle hatırlayacağımız daha nice yılbaşımız olur.`
    },
    {
        title: "Küçük Şeyler",
        feeling: "İzmir'de bir Sevgililer Günü",
        date: "14 Şubat 2026",
        photo: "memory-03.jpeg",
        letter: `Erasmus'a gitmeden önce beni görmek için İzmir'e gelmiştin. Kordon'da yürümüş, Alsancak'ta yemeğe gitmiştik. Seninle şehri gezmek, uzun uzun konuşmak ve o günü birlikte geçirmek bana çok iyi gelmişti.

Bir de Sevgililer Günü çiçeklerin vardı... O kadar güzel bir çiçek almıştın ki çok mutlu olmuştum. Yalnız alerjim de bu mutluluğa ortak olmak istemiş olacak; bütün gün hapşırmıştım. Şimdi düşününce hâlâ gülümsüyorum.

O gün bana, bazen en güzel hediyenin birinin seni görmek için kilometrelerce yol gelmesi olduğunu hatırlattın. Çiçek biraz hapşırtmış olabilir ama hatırası hep güzel kaldı.`
    },
    {
        title: "Cebimde Sen",
        feeling: "uzaklarda bile yanımda",
        date: "25 Nisan 2026",
        photo: "memory-04.jpeg",
        letter: `Erasmus'tayken sen de benimleydin. Telefon kılıfımın arkasında, gittiğim her yere benimle geldin. Hatta düşündüğünden çok daha fazla ülke gezdin.

Yeni bir şehirde, bilmediğim bir sokakta ya da güzel bir manzaraya karşı durduğumda bazen seni özlüyordum. O zaman telefonumu çıkarıp kılıfın arkasındaki fotoğrafımıza bakıyordum.

Yanımda olamadığın günlerde bile seni küçük bir dokunuşla yanımda taşıyabilmek güzeldi. Bir sürü yer gördüm ama her yerde aklımın bir köşesinde sen vardın.`
    },
    {
        title: "Yan Koltuk",
        feeling: "yolun en güzel yanı",
        date: "17 Temmuz 2026",
        photo: "memory-05.jpeg",
        letter: `Erasmus'tan döndükten sonra beni otogardan çiçekle karşılaman hâlâ aklımda. Beş ayın ardından seni yeniden görmek, sana sarılmak... O an ne kadar özlediğimi bir kez daha anladım.

Sonra Muğla yolları başladı. Arabayla gezmek, camdan dışarı bakmak, birlikte bir yerlere yetişmeye çalışmadan yol almak... Yan koltukta sen varken yolun kendisi bile güzel oluyordu.

O günlerde en sevdiğim şeylerden biri, uzun zamandır hayalini kurduğum o basit şeye yeniden kavuşmaktı: seninle yan yana olmak. İyi ki geldin, iyi ki beni aldın ve iyi ki o yollara birlikte çıktık.`
    },
    {
        title: "Deniz ve Sen",
        feeling: "beş ay sonra yeniden",
        date: "18 Temmuz 2026",
        photo: "memory-06.jpeg",
        letter: `Erasmus'tan döndükten sonra beni tatile götürmüştün. Seni beş ay sonra ilk kez görecektim; otogarda elinde çiçeklerle beni bekliyordun. Sana kavuştuğum o anı unutamam.

Muğla'da araba kiraladık, birlikte gezdik, yeni yerler gördük. Gecenin bir vakti Marmaris'te denize girmemiz de tatilin en unutulmaz anlarından biri oldu. Biraz spontane, biraz çılgın ama tam da bizim sevdiğimiz gibiydi.

Beş ay boyunca biriktirdiğim özlem, o tatilde yerini kahkahalara, sarılmalara ve birlikte geçirdiğimiz güzel günlere bıraktı. Deniz güzeldi ama benim için tatilin en güzel tarafı senin yeniden yanımda olmandı.`
    },
    {
        title: "O Göz Kırpma",
        feeling: "yeniden biz",
        date: "18 Ekim 2026",
        photo: "memory-07.jpeg",
        letter: `Ankara'ya Adamlar konserine gitmiştik. O gün bizim için yalnızca güzel bir konser günü değildi; resmen barıştığımız gündü.

Ne kadar mutlu olduğumu anlatmak zor. Hem yeniden birbirimize kavuştuğumuz için hem de birlikte yaptığımız o küçük kaçamaklar için içim içime sığmıyordu.

Konserin, yolun, o günün heyecanının hepsi birbirine karışmıştı. Bir süredir özlediğim şeyi yeniden yaşıyordum: seninle plan yapmak, yola çıkmak, gülmek ve günün sonunda yine yan yana olmak.

O fotoğraftaki göz kırpmanı gördükçe o günkü mutluluğum aklıma geliyor. İyi ki o gün yeniden biz olduk.`
    },
    {
        title: "Sana Bakarken",
        feeling: "birlikte geçen sıradan günler",
        date: "19 Kasım 2026",
        photo: "memory-08.jpeg",
        letter: `O aralar her gün görüşmek istiyordun. Bunu bilmek beni öyle mutlu ediyordu ki... Birlikte geçirebildiğimiz zamanların kıymetini daha çok hissediyordum.

Bazen sevgili gibi, bazen iki yakın arkadaş gibi takılıyorduk. Birlikte gülüyor, konuşuyor, ders çalışıyorduk. Her anın özel bir plana dönüşmesine gerek yoktu; aynı ortamda olmak bile yetiyordu.

Sanırım en sevdiğim şeylerden biri de bu: seninle yalnızca özel günleri değil, sıradan günleri de paylaşabilmek. Birlikte geçirdiğimiz o küçük zamanlar benim için düşündüğünden çok daha değerli.`
    },
    {
        title: "Bizim Ağacımız",
        feeling: "ilk sinemamız",
        date: "6 Aralık 2026",
        photo: "memory-09.jpeg",
        letter: `O gün arkadaşlarınla sinemaya gitmiştik. Belki sıradan bir sinema planıydı ama bizim için bir ilki vardı: birlikte ilk kez sinemaya gitmiştik.

Yan yana oturup filmi izlediğimiz o günü şimdi bu ağacın süslerinden birine dönüştürdüm. Çünkü bazen bir anının özel olması için büyük bir şey yaşanması gerekmiyor. İlk kez yaptığımız küçücük bir şey bile yıllar sonra hatırlayınca yüzümüzü güldürebiliyor.

Bu da bizim ilklerimizden biri olarak burada kalsın. Daha izleyeceğimiz çok film, birlikte biriktireceğimiz çok anı olsun.`
    },
    {
        title: "Beraber Büyümek",
        feeling: "tanıdık bir mutluluk",
        date: "11 Aralık 2026",
        photo: "memory-10.jpeg",
        letter: `O gün beni yurttan almaya gelmiştin. Bir anda kendimi yeniden birinci sınıftaymışım gibi hissettim; çünkü o zamanlar da böyle yapardın. Aradan zaman geçmişti ama o tanıdık his hiç değişmemişti.

Birlikte kahve içtik, sonra bilardo oynamaya gittik. Çok büyük bir planımız yoktu ama gün o kadar güzeldi ki eve dönerken yüzümde kocaman bir gülümseme vardı.

Büyümek, değişmek, başka günlerden geçmek... Bütün bunların arasında bazı şeylerin aynı kalması çok güzel. Mesela senin gelip beni yurttan alman ve benim o an yine ilk günlerdeki kadar mutlu olmam.

Seninle böyle nice sıradan ama benim için çok özel günlere.`
    }
];

/* Yıldız: erkek arkadaşının kendi mektubunu yazdığı özel sürpriz */
const starMemory = {
    title: "3. Yılbaşımız?",
    feeling: "son mektup senden",
    date: "31 Aralık 2026",
    photo: "memory-11.jpeg",
    special: true,
    letter: `İki yılbaşı geçti, şimdi üçüncüsündeyiz. Birlikte biriktirdiğimiz anılar, gülüşler ve yaşadığımız her şey için çok mutluyum.

Bu kez senden küçük bir şey istiyorum: bu ağacın son mektubu sana ait olsun.

Bana içinden geçenleri, birlikte geçirdiğimiz zaman için hissettiklerini ve ikimiz için kurduğun hayalleri yaz.`
};

/* =====================================================
   2. YARDIMCILAR
===================================================== */

const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Gizli sekmede localStorage hata verebilir; site yine de çalışsın */
const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); return true; } catch { return false; } }
};

/* Sabit tohumlu rastgele: ağaç her açılışta aynı görünür */
let seed = 20261231;
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const between = (min, max) => min + random() * (max - min);

/* =====================================================
   3. AĞAÇ (canvas üzerine tek tek iğne yaprak çizilir)
===================================================== */

const APEX = 96;
const BASE = 648;
const halfWidth = (y) => 14 + Math.pow((y - APEX) / (BASE - APEX), 0.92) * 250;

function drawTree() {
    const canvas = $("tree");
    const ctx = canvas.getContext("2d");
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.lineCap = "round";

    const glow = (x, y, r, color) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    /* Zemin ışığı ve gölge */
    ctx.save();
    ctx.translate(300, 706);
    ctx.scale(1, 0.14);
    glow(0, 0, 300, "rgba(236,214,170,.30)");
    ctx.restore();

    /* Gövde */
    const trunk = ctx.createLinearGradient(274, 0, 326, 0);
    trunk.addColorStop(0, "#2b1a10");
    trunk.addColorStop(0.5, "#6b462c");
    trunk.addColorStop(1, "#24150d");
    ctx.fillStyle = trunk;
    ctx.fillRect(276, 600, 48, 100);

    /* İçteki koyu dolgu (dalların arasından arka plan görünmesin) */
    ctx.fillStyle = "#082219";
    ctx.beginPath();
    ctx.moveTo(300, APEX + 10);
    for (let y = APEX + 40; y <= BASE - 25; y += 26) {
        ctx.lineTo(300 + halfWidth(y) * 0.72, y);
        ctx.lineTo(300 + halfWidth(y) * 0.55, y + 4);
    }
    for (let y = BASE - 25; y >= APEX + 40; y -= 26) {
        ctx.lineTo(300 - halfWidth(y) * 0.55, y + 4);
        ctx.lineTo(300 - halfWidth(y) * 0.72, y);
    }
    ctx.fill();

    const shades = ["#0b2e20", "#11402c", "#175238", "#1f6343", "#2c7650"];

    function branch(x0, y0, x1, y1, light) {
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2 + 13;

        ctx.strokeStyle = "#1b1a10";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.stroke();

        const steps = Math.max(8, Math.hypot(x1 - x0, y1 - y0) / 4.2);
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const u = 1 - t;
            const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
            const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
            const angle = Math.atan2(2 * u * (cy - y0) + 2 * t * (y1 - cy), 2 * u * (cx - x0) + 2 * t * (x1 - cx));
            const length = between(9, 17) * (1 - t * 0.35);
            const level = Math.min(4, Math.max(0, Math.floor(t * 2.4 + light + between(-1.1, 1.1))));

            for (const side of [-1, 1]) {
                const a = angle + side * between(0.45, 1.15);
                ctx.strokeStyle = shades[level];
                ctx.lineWidth = between(1.1, 2);
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + Math.cos(a) * length, y + Math.sin(a) * length);
                ctx.stroke();
                /* dal ucunda üstten vuran sıcak ışık / kar pırıltısı */
                if (side === -1 && t > 0.7 && random() < 0.11) {
                    ctx.strokeStyle = random() < 0.3 ? "rgba(235,243,236,.75)" : "rgba(150,186,112,.65)";
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(x, y - 1);
                    ctx.lineTo(x + Math.cos(a) * length * 0.8, y + Math.sin(a) * length * 0.8 - 1);
                    ctx.stroke();
                }
            }
        }
    }

    /* Aşağıdan yukarıya dal katmanları */
    for (let y = BASE; y > APEX + 22; y -= 17) {
        const w = halfWidth(y);
        const count = Math.round(5 + w / 17);
        for (let i = 0; i < count; i++) {
            const spread = ((i + between(0.15, 0.85)) / count) * 2 - 1;
            const endX = 300 + spread * w + between(-7, 7);
            const endY = y + between(-9, 14) - (1 - Math.abs(spread)) * 4;
            const startX = 300 + spread * w * 0.18;
            const startY = y - between(24, 46) * Math.min(1, w / 90);
            branch(startX, startY, endX, endY, between(0.1, 1.3) + (Math.abs(spread) > 0.7 ? 0.4 : 0));
        }
    }

    /* Tepe filizi */
    for (let i = 0; i < 9; i++) {
        branch(300, APEX + 4 + i * 4, 300 + (i % 2 ? 1 : -1) * (5 + i * 2), APEX + 16 + i * 5, 1.6);
    }

    /* Şampanya rengi boncuk zincirleri */
    const garlands = [
        [244, 214, 345, 242, 34], [208, 314, 392, 320, 48],
        [160, 420, 434, 396, 66], [128, 512, 474, 530, 62], [112, 585, 420, 610, 34]
    ];
    for (const [x0, y0, x1, y1, sag] of garlands) {
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2 + sag;
        const beads = Math.round((x1 - x0) / 7.5);
        for (let i = 0; i <= beads; i++) {
            const t = i / beads;
            const u = 1 - t;
            const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
            const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
            const bead = ctx.createRadialGradient(x - 1, y - 1, 0, x, y, 3.2);
            bead.addColorStop(0, "#fff6d8");
            bead.addColorStop(1, "#9c7536");
            ctx.fillStyle = bead;
            ctx.beginPath();
            ctx.arc(x, y, i % 2 ? 2.2 : 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    /* Sıcak ışıklar */
    const twinkles = $("twinkles");
    let lightCount = 0;
    for (let y = APEX + 40; y < BASE; y += 27) {
        const w = halfWidth(y) * 0.86;
        const count = Math.max(2, Math.round(w / 29));
        for (let i = 0; i < count; i++) {
            const x = 300 - w + ((i + between(0.1, 0.9)) / count) * w * 2;
            const ly = y + between(-12, 12);
            glow(x, ly, 14, "rgba(255,184,80,.55)");
            ctx.fillStyle = "#fff0bf";
            ctx.beginPath();
            ctx.arc(x, ly, 1.9, 0, Math.PI * 2);
            ctx.fill();

            if (lightCount++ % 3 === 0) {
                const dot = document.createElement("span");
                dot.className = "twinkle";
                dot.style.left = `${x / 6}%`;
                dot.style.top = `${ly / 7.6}%`;
                dot.style.animationDelay = `${-between(0, 3)}s`;
                twinkles.appendChild(dot);
            }
        }
    }
}

/* =====================================================
   4. HEDİYE PAKETLERİ
===================================================== */

function gift(x, y, w, h, box, ribbon, pattern = "") {
    const mid = x + w / 2;
    let decor = "";
    if (pattern === "dots") {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 4; j++) {
                decor += `<circle cx="${x + 9 + j * (w - 18) / 3}" cy="${y + 22 + i * (h - 32) / 2}" r="2" fill="${ribbon}" opacity=".55"/>`;
            }
        }
    } else if (pattern === "stripes") {
        for (let i = x + 8; i < x + w - 6; i += 13) {
            decor += `<rect x="${i}" y="${y + 12}" width="4" height="${h - 14}" fill="${ribbon}" opacity=".22"/>`;
        }
    }
    return `<ellipse cx="${mid}" cy="${y + h}" rx="${w * 0.62}" ry="7" fill="#000" opacity=".38"/>
        <rect x="${x}" y="${y + 8}" width="${w}" height="${h - 8}" rx="3" fill="${box}"/>
        ${decor}
        <rect x="${x}" y="${y + 8}" width="${w}" height="${h - 8}" rx="3" fill="url(#shade)"/>
        <rect x="${mid - 6}" y="${y + 8}" width="12" height="${h - 8}" fill="${ribbon}"/>
        <rect x="${x - 4}" y="${y}" width="${w + 8}" height="15" rx="3" fill="${box}"/>
        <rect x="${x - 4}" y="${y}" width="${w + 8}" height="15" rx="3" fill="url(#shade)"/>
        <rect x="${mid - 7}" y="${y}" width="14" height="15" fill="${ribbon}"/>
        <g fill="${ribbon}" stroke="#000" stroke-opacity=".18">
            <path d="M${mid} ${y}C${mid - 10} ${y - 26} ${mid - 36} ${y - 14} ${mid - 22} ${y - 3}Z"/>
            <path d="M${mid} ${y}C${mid + 10} ${y - 26} ${mid + 36} ${y - 14} ${mid + 22} ${y - 3}Z"/>
            <circle cx="${mid}" cy="${y - 2}" r="6"/>
        </g>`;
}

function drawGifts() {
    $("gifts").innerHTML = `
        <defs><linearGradient id="shade" x1="0" x2="1">
            <stop offset="0" stop-color="#fff" stop-opacity=".16"/>
            <stop offset=".45" stop-color="#fff" stop-opacity="0"/>
            <stop offset="1" stop-color="#000" stop-opacity=".38"/>
        </linearGradient></defs>
        ${gift(70, 640, 96, 82, "#6e1f2c", "#dfc48a", "dots")}
        ${gift(180, 676, 66, 52, "#e9dcc0", "#7d2634", "stripes")}
        ${gift(362, 668, 78, 62, "#1d4a37", "#dfc48a", "stripes")}
        ${gift(446, 634, 88, 90, "#c9a765", "#5c1724", "dots")}
        ${gift(262, 694, 62, 42, "#8c2f3d", "#f2e6c9")}`;
}

/* =====================================================
   5. SÜSLER
===================================================== */

/* [x, y] — 600x760 sahne koordinatı. 1. anı en altta, 10. anı tepede. */
const positions = [
    [155, 570], [300, 585], [445, 555],
    [430, 450], [300, 430], [160, 450],
    [180, 335], [300, 315], [420, 335],
    [300, 205]
];

const cap = `<rect x="25" y="7" width="10" height="9" rx="2" fill="#d9bd7c"/>
    <circle cx="30" cy="5" r="3.5" fill="none" stroke="#e8d29c" stroke-width="1.6"/>`;

const shine = `<ellipse cx="22" cy="27" rx="4" ry="7" transform="rotate(35 22 27)" fill="#fff" opacity=".55"/>`;

const shapes = {
    ball: "M30 14a20 20 0 1 1-.1 0Z",
    drop: "M30 14C34 24 47 30 47 42A17 17 0 0 1 13 42C13 30 26 24 30 14Z",
    heart: "M30 55C12 43 7 33 10 25C13 16 25 14 30 23C35 14 47 16 50 25C53 33 48 43 30 55Z",
    bell: "M30 13C18 13 18 30 15 40L10 47H50L45 40C42 30 42 13 30 13Z",
    star: "M30 13 36 27 51 28.500 40 39 43 54 30 46 17 54 20 39 9 28.500 24 27Z"
};

/* [şekil, açık renk, koyu renk, desen] */
const styles = [
    ["ball", "#d2495a", "#5e0f1d", `<path d="M11 31q19 9 38 0M11 39q19 9 38 0" fill="none" stroke="#f3dfaa" stroke-width="2"/>`],
    ["heart", "#f0a6a6", "#8e3142", ""],
    ["ball", "#fff0c4", "#a57b32", `<g fill="#7a5a20" opacity=".55"><circle cx="17" cy="35" r="2"/><circle cx="25" cy="40" r="2"/><circle cx="34" cy="40" r="2"/><circle cx="43" cy="35" r="2"/></g>`],
    ["bell", "#f7e3ae", "#9c6f2a", `<circle cx="30" cy="51" r="4.500" fill="#d9b566"/><path d="M15 42h30" stroke="#7d2634" stroke-width="3"/>`],
    ["ball", "#cfe0e6", "#3d6475", `<g stroke="#fff" stroke-width="1.6" stroke-linecap="round"><path d="M30 24v20M21 29l18 10M39 29 21 39"/></g>`],
    ["drop", "#c9486b", "#520f2b", `<path d="M14 41q16 8 32 0" fill="none" stroke="#f3dfaa" stroke-width="3"/>`],
    ["star", "#fff3cc", "#b58836", ""],
    ["ball", "#fffaf0", "#b5a68a", `<path d="M11 36q10-8 19 0t19 0" fill="none" stroke="#8c2f3d" stroke-width="3.500"/>`],
    ["ball", "#5fa383", "#0e3b2b", `<path d="M30 27c-3-5-11-2-8 4l8 9 8-9c3-6-5-9-8-4Z" fill="#f3dfaa"/>`],
    ["drop", "#f2d3b8", "#9a5f4a", `<path d="M30 24v32M30 24q-14 16-6 30M30 24q14 16 6 30" fill="none" stroke="#fff2df" stroke-width="1.2" opacity=".8"/>`]
];

function ornamentSVG([shape, light, dark, decor], index) {
    return `<svg viewBox="0 0 60 60" aria-hidden="true">
        <defs><radialGradient id="g${index}" cx=".34" cy=".3" r=".8">
            <stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/>
        </radialGradient></defs>
        ${cap}
        <path d="${shapes[shape]}" fill="url(#g${index})" stroke="#f0dca6" stroke-width="1.2"/>
        ${decor}${shine}
    </svg>`;
}

const starSVG = `<svg viewBox="0 0 60 60" aria-hidden="true">
    <defs><radialGradient id="gs"><stop offset="0" stop-color="#fffdf0"/><stop offset=".55" stop-color="#f5d88f"/><stop offset="1" stop-color="#b98a35"/></radialGradient></defs>
    <path d="M30 2 37 21 57 22 41.500 35 47 55 30 43.500 13 55 18.500 35 3 22 23 21Z" fill="url(#gs)" stroke="#fff3c9" stroke-width="1" stroke-linejoin="round"/>
    <path d="M30 2V43.500M57 22 18.500 35M47 55 23 21M13 55 37 21M3 22 41.500 35" stroke="#fff" stroke-opacity=".3" fill="none"/>
</svg>`;

const READ_KEY = "ourChristmasRead";
const allMemories = [...memories, starMemory];
const opened = new Set((store.get(READ_KEY) || "").split(",").filter(Boolean));

function updateProgress() {
    const progress = $("progress");
    if (!progress) return;
    const count = opened.size;
    progress.textContent = count === allMemories.length
        ? "Bütün mektuplar açıldı ♥"
        : `${count} / ${allMemories.length} mektup açıldı`;
}

function hangOrnament(memory, index, x, y, svg) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = memory.special ? "ornament star" : "ornament";
    button.style.left = `${x / 6}%`;
    button.style.top = `${y / 7.6}%`;
    button.style.animationDelay = `${index * 0.62}s`;
    button.setAttribute("aria-label", `${memory.title} mektubunu aç`);
    button.innerHTML = `${svg}<span class="tip">${memory.title}</span>`;
    button.firstElementChild.style.animationDelay = `${-index * 0.7}s`;
    if (opened.has(String(index))) button.classList.add("read");
    button.addEventListener("click", () => openMemory(memory, index, button));
    $("ornaments").appendChild(button);
}

/* =====================================================
   6. MEKTUBU AÇ / KAPAT
===================================================== */

const dialog = $("memory");
const envelope = $("envelope");
const card = $("card");
let timers = [];
let opener = null;

function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
}

function showCard() {
    clearTimers();
    envelope.hidden = true;
    card.classList.add("visible");
    dialog.scrollTop = 0;
    $("backButton").focus({ preventScroll: true });
}

function openMemory(memory, index, button) {
    if (dialog.open) return;
    clearTimers();
    opener = button;

    $("memoryTitle").textContent = memory.title;
    if ($("memoryFeeling")) $("memoryFeeling").textContent = memory.feeling;
    $("memoryDate").textContent = memory.date || "Bizden bir gün";
    $("memoryPhoto").hidden = false;
    $("memoryPhoto").src = memory.photo;
    $("memoryPhoto").alt = memory.title;
    $("memoryLetter").replaceChildren(...memory.letter.split("\n\n").map((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        return p;
    }));
    $("signature").textContent = memory.special ? "Seni dinliyorum ♥" : SIGNATURE;
    $("writing").hidden = !memory.special;
    $("saveMessage").textContent = "";

    opened.add(String(index));
    store.set(READ_KEY, [...opened].join(","));
    button.classList.add("read");
    updateProgress();

    dialog.classList.remove("closing");
    card.classList.remove("visible");
    envelope.classList.remove("opening");
    envelope.hidden = false;
    dialog.showModal();

    if (reduceMotion) {
        showCard();
    } else {
        timers = [
            setTimeout(() => envelope.classList.add("opening"), 400),
            setTimeout(showCard, 1750)
        ];
    }
}

function closeMemory() {
    if (!dialog.open || dialog.classList.contains("closing")) return;
    clearTimers();
    dialog.classList.add("closing");
    setTimeout(() => {
        dialog.close();
        dialog.classList.remove("closing");
        if (opener) opener.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 400);
}

envelope.addEventListener("click", showCard);
$("backButton").addEventListener("click", closeMemory);
dialog.addEventListener("cancel", (event) => {   // Esc tuşu
    event.preventDefault();
    closeMemory();
});
dialog.addEventListener("click", (event) => {    // boşluğa dokununca kapat
    if (event.target === dialog) closeMemory();
});
$("memoryPhoto").addEventListener("error", (event) => {
    event.target.hidden = true;
    console.error("Fotoğraf yüklenemedi:", event.target.getAttribute("src"));
});

/* =====================================================
   7. ONUN MEKTUBU
===================================================== */

const LETTER_KEY = "ourChristmasLetter";   // eski sitedeki anahtarla aynı
const hisLetter = $("hisLetter");
const say = (text) => { $("saveMessage").textContent = text; };

hisLetter.value = store.get(LETTER_KEY) || "";
hisLetter.addEventListener("input", () => store.set(LETTER_KEY, hisLetter.value));

$("saveLetter").addEventListener("click", () => {
    if (!hisLetter.value.trim()) return say("Önce bana bir şeyler yazmalısın ♥");
    say(store.set(LETTER_KEY, hisLetter.value)
        ? "Mektubun bu cihazda saklandı. Bana ulaşması için kopyalayıp gönder ♥"
        : "Bu tarayıcı kaydetmeye izin vermiyor. Kopyalayıp bana gönder ♥");
});

$("copyLetter").addEventListener("click", async () => {
    if (!hisLetter.value.trim()) return say("Kopyalamak için önce mektubunu yazmalısın.");
    try {
        await navigator.clipboard.writeText(hisLetter.value.trim());
        say("Mektubun kopyalandı. Şimdi bana gönder ♥");
    } catch {
        hisLetter.select();
        say("Metni seçtim, kopyalayıp gönderebilirsin.");
    }
});

/* =====================================================
   8. MÜZİK  (oynatıcı yalnızca istenince yüklenir)
===================================================== */

const playButton = $("playButton");
const player = $("player");

function setMusic(on) {
    if (on && !player.firstChild) {
        const frame = document.createElement("iframe");
        frame.src = "https://www.youtube-nocookie.com/embed/oAlnrYoLMaI?autoplay=1&playsinline=1&rel=0";
        frame.title = "Sertab Erener - Tesadüf Aşk";
        frame.allow = "autoplay; encrypted-media; picture-in-picture";
        frame.allowFullscreen = true;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        player.appendChild(frame);
    }
    if (!on) player.replaceChildren();
    player.hidden = !on;
    $("music").classList.toggle("playing", on);
    playButton.textContent = on ? "■  Kapat" : "▶  Dinle";
    playButton.setAttribute("aria-expanded", String(on));
}

playButton.addEventListener("click", () => setMusic(player.hidden));
const heroMusic = $("heroMusic");
if (heroMusic) {
    heroMusic.addEventListener("click", () => {
        setMusic(true);
        $("music").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });
}

/* =====================================================
   9. KAR
===================================================== */

function startSnow() {
    const canvas = $("snow");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];

    function resize() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const widthChanged = width !== canvas.clientWidth;
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        /* mobilde adres çubuğu yüzünden kar baştan başlamasın */
        if (widthChanged) {
            flakes = Array.from({ length: Math.min(90, Math.round(width / 11)) }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 1.7 + 0.5,
                speed: Math.random() * 0.5 + 0.18,
                phase: Math.random() * 6.28
            }));
        }
    }

    function frame() {
        ctx.clearRect(0, 0, width, height);
        for (const f of flakes) {
            f.y += f.speed;
            f.phase += 0.008;
            f.x += Math.sin(f.phase) * 0.25;
            if (f.y > height + 4) { f.y = -4; f.x = Math.random() * width; }
            ctx.fillStyle = `rgba(255,250,238,${0.22 + f.r * 0.2})`;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(frame);
}

/* =====================================================
   10. BAŞLAT
===================================================== */

drawTree();
drawGifts();
hangOrnament(starMemory, memories.length, 300, 88, starSVG);
for (let i = memories.length - 1; i >= 0; i--) {
    hangOrnament(memories[i], i, ...positions[i], ornamentSVG(styles[i], i));
}
updateProgress();
if (!reduceMotion) startSnow();
