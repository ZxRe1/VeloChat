/* =====================================
   VELOCHAT WEBSITE
   JavaScript Configuration
   Developer: VELTRIX
===================================== */

/* =====================================
   1. APK CONFIGURATION
===================================== */

const VeloChatConfig = {
    isReleased: false,

    version: "",
    apkPath: "",
    fileSize: "",
    minimumAndroid: "",
    releaseDate: "",
    sha256: "",

    description: "APK VeloChat belum tersedia untuk diunduh. Silakan kembali setelah pengumuman rilis resmi.",

    features: [
        {
            name: "Chat Pribadi",
            description: "Berkomunikasi secara pribadi dengan pengguna lain."
        },
        {
            name: "Chat Grup",
            description: "Berkomunikasi bersama beberapa pengguna dalam satu grup."
        },
        {
            name: "Login Nomor HP dengan OTP",
            description: "Sistem autentikasi menggunakan nomor telepon dan kode OTP."
        },
        {
            name: "Profil Pengguna",
            description: "Mengelola informasi dan identitas profil pengguna."
        },
        {
            name: "Status Online dan Last Seen",
            description: "Menampilkan status aktivitas dan waktu terakhir pengguna terlihat."
        },
        {
            name: "Pengiriman Pesan dan Media",
            description: "Mendukung komunikasi melalui pesan dan media."
        },
        {
            name: "Enkripsi End-to-End",
            description: "Perlindungan komunikasi menggunakan enkripsi end-to-end."
        },
        {
            name: "Pengaturan Privasi",
            description: "Mengatur preferensi privasi akun pengguna."
        },
        {
            name: "Notifikasi Pesan",
            description: "Memberikan pemberitahuan ketika ada pesan masuk."
        }
    ],

    versions: []
};


/* =====================================
   2. ELEMENT REFERENCES
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

const downloadButton = document.getElementById("downloadButton");
const downloadStatus = document.getElementById("downloadStatus");
const downloadDescription = document.getElementById("downloadDescription");

const appVersion = document.getElementById("appVersion");
const appSize = document.getElementById("appSize");
const minimumAndroid = document.getElementById("minimumAndroid");
const releaseDate = document.getElementById("releaseDate");

const sha256Value = document.getElementById("sha256Value");

const heroReleaseStatus = document.getElementById("heroReleaseStatus");

const featureList = document.getElementById("featureList");
const versionList = document.getElementById("versionList");


/* =====================================
   3. HAMBURGER MENU
===================================== */

function closeMenu() {
    menuToggle.classList.remove("active");
    navigation.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
}

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu" : "Buka menu"
    );
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", event => {
    if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }
});


/* =====================================
   4. DOWNLOAD SYSTEM
===================================== */

function updateDownloadStatus() {
    if (VeloChatConfig.isReleased !== true) {
        showComingSoon();
        return;
    }

    const validConfiguration =
        VeloChatConfig.version &&
        VeloChatConfig.apkPath &&
        VeloChatConfig.fileSize &&
        VeloChatConfig.minimumAndroid &&
        VeloChatConfig.releaseDate &&
        VeloChatConfig.sha256;

    if (!validConfiguration) {
        showComingSoon();
        console.warn("Konfigurasi APK belum lengkap.");
        return;
    }

    showAvailable();
}


function showComingSoon() {
    downloadStatus.textContent = "Coming Soon";

    downloadDescription.textContent =
        VeloChatConfig.description;

    appVersion.textContent = "Belum tersedia";
    appSize.textContent = "Belum tersedia";
    minimumAndroid.textContent = "Belum tersedia";
    releaseDate.textContent = "Belum tersedia";

    sha256Value.textContent = "Belum tersedia";

    downloadButton.href = "#";
    downloadButton.removeAttribute("download");
    downloadButton.setAttribute("aria-disabled", "true");

    downloadButton.onclick = event => {
        event.preventDefault();
    };

    heroReleaseStatus.innerHTML = `
        <span class="status-dot"></span>
        <span>Coming Soon</span>
    `;
}


function showAvailable() {
    downloadStatus.textContent = "Available";

    downloadDescription.textContent =
        "VeloChat sudah tersedia. Unduh APK melalui tombol resmi berikut.";

    appVersion.textContent = VeloChatConfig.version;
    appSize.textContent = VeloChatConfig.fileSize;
    minimumAndroid.textContent = VeloChatConfig.minimumAndroid;
    releaseDate.textContent = VeloChatConfig.releaseDate;

    sha256Value.textContent = VeloChatConfig.sha256;

    downloadButton.href = VeloChatConfig.apkPath;
    downloadButton.setAttribute("download", "");
    downloadButton.setAttribute("aria-disabled", "false");

    downloadButton.onclick = null;

    heroReleaseStatus.innerHTML = `
        <span class="status-dot"></span>
        <span>Available</span>
    `;
}


/* =====================================
   5. FEATURE LIST
===================================== */

function renderFeatures() {
    if (!VeloChatConfig.features.length) {
        featureList.innerHTML = `
            <div class="content-card">
                <p>Informasi fitur akan diperbarui.</p>
            </div>
        `;
        return;
    }

    featureList.innerHTML = VeloChatConfig.features
        .map(feature => `
            <article class="content-card">
                <h3>${escapeHTML(feature.name)}</h3>
                <p>${escapeHTML(feature.description)}</p>
            </article>
        `)
        .join("");
}


/* =====================================
   6. VERSION HISTORY
===================================== */

function renderVersionHistory() {
    if (!VeloChatConfig.versions.length) {
        versionList.innerHTML = `
            <div class="content-card">
                <p>Riwayat versi belum tersedia.</p>
            </div>
        `;
        return;
    }

    versionList.innerHTML = VeloChatConfig.versions
        .map(version => `
            <article class="content-card">
                <h3>${escapeHTML(version.version)}</h3>
                <p>${escapeHTML(version.date || "Tanggal belum tersedia")}</p>
                <p>${escapeHTML(version.changelog)}</p>
            </article>
        `)
        .join("");
}


/* =====================================
   7. HTML SAFETY
===================================== */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


/* =====================================
   8. FOOTER YEAR
===================================== */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* =====================================
   9. INITIALIZATION
===================================== */

function initializeVeloChat() {
    updateDownloadStatus();
    renderFeatures();
    renderVersionHistory();

    aboutReleaseDate.textContent =
        VeloChatConfig.releaseDate || "Akan diumumkan.";
}

initializeVeloChat();


/* =====================================
   END VELOCHAT WEBSITE
===================================== */
