
const PIN = "110526";

let typed = "";
let currentPage = 0;

// ===============================
// DATA CERITA
// ===============================

const chapters = [
    {
        title: "the day we met",
        date: "08 march 2024",
        subtitle: "three words that started everything",
        paragraphs: [
            `"p, nia bukan?" 3 kata doang, but that was where everything started, awalnya kita cuma sekedar mabar biasa, seiring waktu, kita mulai sering bertukar cerita, kamu menceritakan tentang seorang yang ada dimasalalu kamu, tentang bagaimana kamu belum bisa ngelupain dia, begitupun aku, terkadang aku juga ikut menceritakan kisahku sendiri, kita berdua sama sama punya cerita tentang masalalu, dan anehnya, kita saling mendengar cerita satu sama lain, dan disela sela obrolan kita, aku selalu ngisengin kamu, gatau kenapa, rasanya seru aja ngeliat reaksi kamu setiap aku isengin, kadang aku sengaja mencari candaan buat ngisengin kamu, atau juga biar kita tetep bisa chatting aja, keknya aku belom sadar, ternyata aku mulai menikmati hal hal kecil bareng kamu, yang awalnya kita kenalan cuma biar punya temen mabar, lama lama aku punya seseorang untuk diajak bicara, bercanda, berbagi cerita, dan menghabiskan waktu, kita gatau kedepannya bakal jadi apa, gatau ternyata 2 orang yang awalnya cuma niat buat nyari temen mabar malah punya cerita sampe sejauh ini.`
        ]
    },
    {
        title: "our first eid after meeting",
        date: "10 april 2024",
        subtitle: "a day we spent separately",
        paragraphs: [
            `lebaran pertama setelah kita saling kenal, waktu itu kita masih menjalani hari masing masing, bahkan gada percakapan khusus di antara kita, mungkin waktu itu kita belum tahu kalau suatu hari nanti, orang yang pernah kita kenal secara sederhana ini bakal menjadi seseorang yang begitu berarti`
        ]
    },
    {
        title: "finding an excuse to talk",
        date: "12 october 2024",
        subtitle: "sometimes, i just wanted to talk to you",
        paragraphs: [
            `sometimes, a simple question is just an excuse to start a conversation, setelah sempat lost contact dari 8 juni sampai 12 oktober 2024, akhirnya aku coba buat ngechat kamu lagi, aku buka obrolan dengan kalimat sederhana, "teh mau nanya", padahal sebenarnya aku udah tau arti dari kalimat yang mau kutanyain, "kumaha maneh we, urang mah cape hayang sare" aku tau artinya, tapi sengaja nanya ke kamu soalnya biar punya alasan untuk mulai percakapan sama kamu lagi, sejak kejadian lost contact itu, ada satu hal yang ku pikirin, aku gamau kehilangan komunikasi sama kamu lagi, mangkanya, aku mulai sering mencari alasan random buat bisa chatting sama kamu, bahkan kadang aku sengaja nanyain hal hal yang sebenarnya aku udah tau jawabannya, jujur, aku kangen kamu, aku pengen ngobrol sama kamu, pengen tau kabar kamu, dan pengen ngabisin lebih banyak waktu sama kamu, tapi saat itu aku ga bisa ngapa ngapain, karena aku bukan siapa siapa kamu, aku ga punya alasan buat nuntut waktumu atau berharap kamu selalu ada buatku, jadi saat itu aku cuma bisa mencari alasan sederhana untuk tetap terhubung sama kamu, sesederhana itu caraku supaya kita ga kembali menjadi dua orang asing`
        ]
    },
    {
        title: "a little update from you",
        date: "19 october 2024",
        subtitle: "the little things made my day",
        paragraphs: [
            `the little things that made my day, tanggal 19 Oktober 2024, tiba tiba kamu ngirimin aku foto kamu lagi makan bareng teman teman kamu, jujur aku seneng banget waktu itu sekaligus gagapercaya, jadi aku mastiin dulu dengan nanya, "salkir apa gimana?", ternyata bukan salah kirim, kamu emang sengaja ngirim foto itu buat ngasih tau kalo kamu lagi makan sama teman kamu, gatau kenapa, hal sesederhana itu bisa bikin aku seneng banget, rasanya nyenengin banget waktu kamu inisiatif buat ngabari aku, bahkan tanpa harus aku cari cari alasan dulu buat memulai percakapan, tapi aku  gamau kelihatan terlalu senang, jadi aku berusaha tetap stecu stecu padahal sebenarnya aku berharap kamu bakal terus ngabarin aku, aku suka ketika kamu tiba tiba ngirim foto atau sekadar memberi kabar tentang apa yang lagi kamu lakuin, maybe you didn't realize it, but those little updates meant a lot to me, sometimes, the smallest things can make someone really happy`
        ]
    },
    {
        title: "our first call",
        date: "25 march 2025",
        subtitle: "the night i wished would last a little longer",
        paragraphs: [
            `the night i wished would last a little longer, pertama kalinya kita call, meskipun saat itu kita cuma main roblox, gatau kenapa aku seneng banget, kita ngabisin waktu berdua, bercanda, dan ngobrol sampai tengah malam, mungkin buat orang lain itu cuma malam biasa, cuma sekedar main game dengan teman, tapi buat aku, malam itu punya kesan tersendiri, rasanya seneng bisa ngabisin waktu selama itu sama kamu, sampai ga kerasa hari makin larut, and honestly, if i could go back to that night, i'd still choose to spend it with you`
        ]
    },
    {
        title: "do we want to stay close?",
        date: "28 march 2025",
        subtitle: "this time, i wasn't joking",
        paragraphs: [
            `tanggal 28 maret 2025, kamu  nanya, "kenapa ya kita tu bentarbentar deket, trs nanti tbtb kaya orang gakenal gt aja, tapi abistu deket lagi, trs gitulagi", jujur sebenarnya aku juga gatau harus jawab apa, mungkin emang karena kadang kita kehabisan topik aja buat diobrolin, dan jawaban ku, "yauda mau deket terus?", mungkin kelihatannya kayak bercanda, tapi aku serius dengan apa yang kukatakan, aku juga ingin kita terus dekat, aku gamau lagi ada masa masa ketika kita tiba tiba menjadi asing satu sama lain, gatau kamu sadar apa ga, sebenarnya itu emang yang aku inginkan sejak lama, aku pengen tetap punya kamu sebagai seseorang yang bisa kuajak bicara, berbagi cerita, dan ngabisin waktu barenh, and this time, i really meant it, u wanted us to stay close`
        ]
    },
    {
        title: "a little closer this eid",
        date: "31 march 2025",
        subtitle: "this time, we knew each other a little better",
        paragraphs: [
            `this time, eid felt a little different,  kalau lebaran tahun lalu kita masih menjalani hari masing masing tanpa banyak berkomunikasi, kali ini kita sudah mulai lebih dekat (lagi), di hari itu, kita saling meminta maaf, saling ngucapin selamat hari raya, dan saling mengabari tentang bagaimana kita ngabisin lebaran, mungkin buat orang lain itu hal yang biasa, tapi buatku ada kebahagiaan tersendiri bisa berbagi sedikit cerita sama kamu di hari raya, karena ditahun sebelumnya gaada yang nemenin aku, thats why dihari yang harusnya ngumpul bareng keluarga dan saudara, aku malah ngajakin kamu majn roblox, meskipun setelah hari itu komunikasi kita ga selalu intens, setidaknya lebaran kali ini menjadi salah satu momen kecil yang masih kuingat, kita masih saling berkabar, masih berbagi cerita, meskipun kita belum tau bagaimana hubungan ini akan berjalan ke depannya, and even though we didn't know what would happen next, i'm glad we got to share that little moment`
        ]
    },
    {
        title: "a little streak, a little realization",
        date: "6 march 2026",
        subtitle: "a simple reminder, and an unexpected answer",
        paragraphs: [
            `setelah Lebaran 2025, komunikasi kita perlahan berubah, kita memang ga benar benar lost contact, tapi percakapan kita juga ga kayak sebelumnya, bahkan selama berbulan bulan, isi chat aku ke kamu isinya cuma ngingetin nyalain streak tiktok, mungkin terdengar sepele, tapi sebenarnya setiap aku ngechat kayak gitu, aku selalu berharap setelah nya kita bisa membicarakan sesuatu, bertukar cerita, atau sekadar ngobrol kayak dulu, tapi ternyata ga, obrolan kita cuma sebatas ngingetin streak, sampai akhirnya, 6 maret 2026 datang, aku masih sama, ngingetin kamu soal streak, tapi kali ini jawaban kamu beda dari biasanya, biasanya kamu jawab "lupa" atau "ketiduran",  tapi kali ini kamu bilang, "kayaknya harus dimatiin streak nya" ,jujur reaksi pertama aku kaget, streak udah banyak pisan mau dimatiin, tapi abis itu aku tau alasan kamu mau matiin streak, karena kamu udah punya cowo, dan dari ngingetin streak yang sederhana, aku tau kalo ternyata ada seseorang yang sudah lebih dulu mengisi hari hari kamu`
        ]
    },
    {
        title: "our third eid together",
        date: "20 march 2026",
        subtitle: "a simple exchange of forgiveness",
        paragraphs: [
            `lebaran ketiga kita sejak pertama kali kenal, ga banyak yang kita obrolin hari itu,  gaada cerita panjang atau percakapan kayak lebaran sembelumnya, gaada roblox, kita cuma saling mengucapkan minal aidin wal faizin, sederhana banget ya? tapi setidaknya di hari itu kita masih saling menyapa dan masih punya kesempatan buat saling memaafkan`
        ]
    },
    {
        title: "a new possibility",
        date: "14 april 2026",
        subtitle: "maybe this time, i had a chance",
        paragraphs: [
        "di hari itu, aku tau kalo hubungan kamu sama dia akhirnya berakhir, jujur aku seneng hehe, bukan cuma karna aku ngeliat ada kesempatan buat kembali masuk ke hidup kamu, tapi juga karna dari awal aku emang kurang suka sama cara dia memperlakukan kamu, you deserve better, aku ngerasa kamu pantes dapet seseorang yang bisa memperlakukan kamu dengan lebih baik, and i can you better, mungkin terdengar egois, but i couldn't lie about how i felt, di satu sisi, aku ikut seneng karena kamu akhirnya lepas dari hubungan yang menurut aku ga baik buat kamu, di sisi lain aku mulai berpikir kalo mungkin kali ini aku punya kesempatan untuk mengenal kamu lebih dekat lagi"
    ]
    },
    {
        title: "when i realized i loved you",
        date: "11 mei 2026",
        subtitle: "i found myself falling for you again",
        paragraphs: [
            `sebenernya, aku ga pernah tau pasti kapan perasaan itu mulai tumbuh, yang aku tau, mungkin semuanya udah dimulai sejak 2024, dari obrolan kita, waktu yang kita habiskan bareng, atau halhal kecil yang mungkin waktu itu ga pernah aku anggap spesial, sampai akhirnya, di 2026, perasaan itu muncul lagi, aku mulai sadar kalo ternyata aku senyaman itu sama kamu, meskipun selama ini kamu cuma nemenin aku lewat hp, ldr tidur besok cium hp lagi, tapi entah gimana caranya, kamu selalu ada buat aku, bahkan saat kita cuma sebatas teman, adanya kamu tetap berarti banyak buatku, aku suka kamu bukan cuma karena kamu cantik, ada banyak hal kecil dari kamu yang bikin aku jadimakin suka, perhatian perhatian kecil yang sering kamu tunjukin, cara kamu memperlakukan aku, cara kamu ngerespon cerita cerita aku, sampai hal hal kecil yang mungkin ga pernah kamu sadari, aku suka semua itu, aku suka bagaimana kamu memperlakukan aku, dan aku suka bagaimana hari hariku terasa lebih menyenangkan ketika ada kamu di dalamnya, sampai akhirnya aku sadar, aku gamau cuma ngabisin  waktu sama kamu sebagai teman, aku ingin lebih dari itu, aku gamau kehilangan kamu lagi, aku gamau kita kembali jadi dua orang asing, aku ingin tetap ada di hari hari kamu, dan aku juga ingin kamu tetap ada di hari hari aku, i love you so bad sayang, and somehow, after everything, i found myself falling for you again`
        ]
    },
    {
        title: "one last thing before the new year",
        date: "31 december 2026",
        subtitle: "a little thank you before another year begins",
        paragraphs: [
             "sebelum tahun ini berakhir, ada satu hal yang pengen aku sampein ke kamu, makasih karna udah bertahan sama aku sampai sejauh ini, makasih karena udah jadi bagian dari tahun ini, makasih karena masih mau menjalani hari hari bareng aku, mungkin tahun ini ga selalu berjalan dengan mudah, tapi aku bersyukur karna bisa ngelewatin bareng kamu, makasih karna udah sabar ngadepin sifat sifat aku, tingkah laku aku, aku tau aku masih jauh dari kata sempurna, tau banget, masih banyak hal yang perlu aku perbaiki, tapi aku harap, kedepannya aku bisa jadi seseorang yang lebih baik buat kamu, lebih bisa paham sama perasaan kamu, makasih udah hadir dan jadi bagian dari hari hari aku, i'm so grateful to have you in my life, i love you..."
    ]
    },
    {
        title: "another year, still with you",
        date: "1 janauary 2027",
        subtitle: "a new year, a new chapter, and more memories to make together",
        paragraphs: [
            "happy new year, sayang ♡",
            "selamat datang di tahun yang baru, i don't know what this year will bring us, i don't know where it will take us, but i hope we get to make more memories together, let's make another year worth remembering, i'm so grateful to have you in my life, and i hope we get to stay this way for a long time, i love you sayang, happy new year! ♡"
    ]
    }
];


// ===============================
// PIN SYSTEM
// ===============================

const dots = document.querySelectorAll(".dot");
const error = document.getElementById("error");

function updateDots() {
    dots.forEach((dot, index) => {
        dot.textContent = typed[index] || "";
        dot.classList.toggle("on", index < typed.length);
    });
}

function enterPIN(number) {

    if (number === "clear") {
        typed = "";
        error.textContent = "";
        updateDots();
        return;
    }

    if (number === "back") {
        typed = typed.slice(0, -1);
        error.textContent = "";
        updateDots();
        return;
    }

    if (typed.length >= 6) return;

    typed += number;
    updateDots();

    if (typed.length === 6) {

        if (typed === PIN) {

            document.getElementById("lockScreen")
                .classList.add("hidden");

            document.getElementById("storyScreen")
                .classList.remove("hidden");

            renderChapter();

        } else {

            error.textContent = "Hmm... that's not our little secret. Try again!";

            setTimeout(() => {
                typed = "";
                updateDots();
            }, 700);

        }
    }
}

document.getElementById("keypad").addEventListener("click", function(event) {

    const button = event.target.closest("button[data-key]");

    if (button) {
        enterPIN(button.dataset.key);
    }

});

// Bisa input PIN lewat keyboard laptop juga
document.addEventListener("keydown", function(event) {

    if (!document.getElementById("lockScreen")
        .classList.contains("hidden")) {

        if (/^[0-9]$/.test(event.key)) {
            enterPIN(event.key);
        }

        if (event.key === "Backspace") {
            enterPIN("back");
        }

        if (event.key === "Escape") {
            enterPIN("clear");
        }
    }

});


// ===============================
// MENAMPILKAN CHAPTER
// ===============================

function renderChapter() {

    const chapter = chapters[currentPage];

    document.getElementById("num").textContent =
        "CHAPTER " + String(currentPage + 1).padStart(2, "0");

    document.getElementById("title").textContent =
        chapter.title;

    document.getElementById("date").textContent =
        chapter.date;

    document.getElementById("subtitle").textContent =
        chapter.subtitle;

    const body = document.getElementById("body");

    body.innerHTML = "";

    chapter.paragraphs.forEach(function(text) {

        const paragraph = document.createElement("p");

        paragraph.textContent = text;

        body.appendChild(paragraph);

    });

    document.getElementById("count").textContent =
        `${currentPage + 1} / ${chapters.length}`;

    document.getElementById("progress").style.width =
        ((currentPage + 1) / chapters.length * 100) + "%";

    document.getElementById("prev").disabled =
        currentPage === 0;

    document.getElementById("next").disabled = false;

    document.getElementById("next").textContent =
        currentPage === chapters.length - 1
            ? "The End ♡"
            : "Next →";
}


// ===============================
// TOMBOL NEXT & PREVIOUS
// ===============================


document.getElementById("next").addEventListener("click", function() {

    if (currentPage < chapters.length - 1) {

        currentPage++;
        renderChapter();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {
        showLoveGame();
    }

});


document.getElementById("prev").addEventListener("click", function() {

    if (currentPage > 0) {

        currentPage--;

        renderChapter();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

});



// ===============================
// BACKGROUND MUSIC
// ===============================


const backgroundMusic = document.getElementById("backgroundMusic");

const pinMusicBtn = document.getElementById("pinMusicBtn");
const musicBtn = document.getElementById("musicBtn");

function updateMusicButtons() {
    const text = backgroundMusic.paused
        ? "♫ Play Music"
        : "♫ Music: on";

    pinMusicBtn.textContent = text;
    musicBtn.textContent = text;
    }

    async function startMusic() {
    try {
        await backgroundMusic.play();
    } catch (error) {
        console.log("Autoplay diblokir browser");
    }

    updateMusicButtons();
    }

    // autoplay saat website dibuka
    startMusic();

    // tombol musik halaman PIN
    pinMusicBtn.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        await startMusic();
    } else {
        backgroundMusic.pause();
    }
});

    // tombol musik halaman cerita
    musicBtn.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        await startMusic();
    } else {
        backgroundMusic.pause();
    }
});

backgroundMusic.addEventListener("play", updateMusicButtons);
backgroundMusic.addEventListener("pause", updateMusicButtons);

function showLoveGame() {

    const storyScreen = document.getElementById("storyScreen");

    document.querySelector(".header").style.display = "none";
    document.querySelector(".story-heading").style.display = "none";
    document.querySelector(".progress").style.display = "none";
    document.querySelector(".card").style.display = "none";
    document.querySelector(".footer").style.display = "none";

    const game = document.createElement("div");
    game.className = "love-game";

    game.innerHTML = `
    <video class="game-sticker" autoplay loop muted playsinline>
    <source src="stikerlompat.mp4" type="video/mp4">
    </video>
    <h2>Do you love me?</h2>

    <div class="love-buttons">
        <button id="ofCourseBtn">Of course ♡</button>
        <button id="nopeBtn">Nope</button>
    </div>
`;

    storyScreen.appendChild(game);

    let nopeClicks = 0;

    const ofCourseBtn = game.querySelector("#ofCourseBtn");
    const nopeBtn = game.querySelector("#nopeBtn");

    nopeBtn.addEventListener("click", function() {

    nopeClicks++;

    const ofCourseScale = Math.min(1 + nopeClicks * 0.18, 2);
    const nopeScale = Math.max(1 - nopeClicks * 0.12, 0.35);
    const moveRight = nopeClicks * 35;

    ofCourseBtn.style.transform = `scale(${ofCourseScale})`;
    nopeBtn.style.transform =
        `translateX(${moveRight}px) scale(${nopeScale})`;

    if (nopeClicks > 5) {
        nopeBtn.remove();
    }

});

    ofCourseBtn.addEventListener("click", function() {

        game.innerHTML = `
    <video class="game-sticker" autoplay loop muted playsinline>
    <source src="stikerkiss.mp4" type="video/mp4">
    </video>

    <h2>i knew it! ♡</h2>

    <p>and i hope you know that I love you more babe</p>

    <p class="final-heart">♡</p>
    `;

    });

}
