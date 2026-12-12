function buatKodeRapor() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let res = "TKA-";
    for (let i = 0; i < 4; i++) res += chars[Math.floor(Math.random() * chars.length)];
    return res;
}

// =========================================================================
// PENGATURAN PROKTOR & SISTEM KUNCI LAYAR (EXAM LOCK)
// =========================================================================
let examIsActive = false;
let pelanggaranCount = 0;

function muatSettingProktor() {
    // 1. Cek localStorage
    const savedSet = localStorage.getItem("tka_proktor_settings_v3");
    if (savedSet) {
        try {
            const s = JSON.parse(savedSet);
            if (s.durasiMenit) CONFIG_UJIAN.durasiMenit = parseInt(s.durasiMenit);
            if (s.jumlahSoal) CONFIG_UJIAN.jumlahSoal = Math.min(30, Math.max(1, parseInt(s.jumlahSoal)));
            if (s.tokenUjian !== undefined) CONFIG_UJIAN.tokenUjian = s.tokenUjian;
            if (s.acakSoal !== undefined) CONFIG_UJIAN.acakSoal = !!s.acakSoal;
            if (s.kunciLayarAktif !== undefined) CONFIG_UJIAN.kunciLayarAktif = !!s.kunciLayarAktif;
        } catch (e) {}
    }

    // 2. Cek parameter URL dari Link Khusus Proktor (prioritas tertinggi!)
    const params = new URLSearchParams(window.location.search);
    if (params.has("durasi")) CONFIG_UJIAN.durasiMenit = Math.max(5, parseInt(params.get("durasi")) || 60);
    if (params.has("jumlah")) CONFIG_UJIAN.jumlahSoal = Math.min(30, Math.max(1, parseInt(params.get("jumlah")) || 30));
    if (params.has("token")) CONFIG_UJIAN.tokenUjian = params.get("token");
    if (params.has("acak")) CONFIG_UJIAN.acakSoal = params.get("acak") === "1";
    if (params.has("lock")) CONFIG_UJIAN.kunciLayarAktif = params.get("lock") === "1";

    perbaruiTampilanSettingLogin();
}

function perbaruiTampilanSettingLogin() {
    const info = document.getElementById("infoSettingAktif");
    if (info) {
        const lockTxt = CONFIG_UJIAN.kunciLayarAktif ? "🔒 Layar Terkunci" : "🔓 Mode Bebas";
        info.innerText = `⏱️ ${CONFIG_UJIAN.durasiMenit} Menit • 📝 ${CONFIG_UJIAN.jumlahSoal} Soal • ${lockTxt}`;
    }
    const subB = document.getElementById("subBindo");
    const subM = document.getElementById("subMat");
    if (subB) subB.innerText = `${CONFIG_UJIAN.jumlahSoal} Soal Literasi`;
    if (subM) subM.innerText = `${CONFIG_UJIAN.jumlahSoal} Soal Numerasi + 3D`;

    const tokenGroup = document.getElementById("groupToken");
    if (tokenGroup) {
        if (!CONFIG_UJIAN.tokenUjian) tokenGroup.classList.add("hidden");
        else {
            tokenGroup.classList.remove("hidden");
            document.getElementById("inputToken").value = CONFIG_UJIAN.tokenUjian;
        }
    }
}

function bukaModalProktor() {
    if (examIsActive) {
        alert("Tidak bisa membuka Setting Proktor saat ujian sedang berlangsung.");
        return;
    }
    document.getElementById("proktorPinBox").classList.remove("hidden");
    document.getElementById("proktorFormBox").classList.add("hidden");
    document.getElementById("inputPinProktor").value = "";
    document.getElementById("proktorMsg").innerText = "";
    document.getElementById("modalProktor").classList.remove("hidden");
}

function tutupModalProktor() {
    document.getElementById("modalProktor").classList.add("hidden");
}

function verifikasiPinProktor() {
    const pin = document.getElementById("inputPinProktor").value.trim();
    if (pin !== CONFIG_UJIAN.pinOperator) {
        alert("PIN Proktor salah! Silakan periksa kembali PIN Proktor.");
        return;
    }
    document.getElementById("proktorPinBox").classList.add("hidden");
    document.getElementById("proktorFormBox").classList.remove("hidden");
    document.getElementById("setDurasi").value = CONFIG_UJIAN.durasiMenit;
    document.getElementById("setJumlahSoal").value = CONFIG_UJIAN.jumlahSoal;
    document.getElementById("setToken").value = CONFIG_UJIAN.tokenUjian;
    document.getElementById("setAcakSoal").checked = CONFIG_UJIAN.acakSoal;
    document.getElementById("setKunciLayar").checked = CONFIG_UJIAN.kunciLayarAktif;
}

function simpanSettingProktor() {
    const durasi = Math.max(5, parseInt(document.getElementById("setDurasi").value) || 60);
    const jumlah = Math.min(30, Math.max(1, parseInt(document.getElementById("setJumlahSoal").value) || 30));
    const token = document.getElementById("setToken").value.trim();
    const acak = document.getElementById("setAcakSoal").checked;
    const lock = document.getElementById("setKunciLayar").checked;

    CONFIG_UJIAN.durasiMenit = durasi;
    CONFIG_UJIAN.jumlahSoal = jumlah;
    CONFIG_UJIAN.tokenUjian = token;
    CONFIG_UJIAN.acakSoal = acak;
    CONFIG_UJIAN.kunciLayarAktif = lock;

    localStorage.setItem("tka_proktor_settings_v3", JSON.stringify({
        durasiMenit: durasi, jumlahSoal: jumlah, tokenUjian: token, acakSoal: acak, kunciLayarAktif: lock
    }));
    perbaruiTampilanSettingLogin();
    document.getElementById("proktorMsg").innerText = "✅ Pengaturan berhasil disimpan!";
}

function salinLinkSettingProktor() {
    simpanSettingProktor();
    const baseUrl = window.location.origin + window.location.pathname;
    const qs = new URLSearchParams({
        durasi: CONFIG_UJIAN.durasiMenit,
        jumlah: CONFIG_UJIAN.jumlahSoal,
        token: CONFIG_UJIAN.tokenUjian,
        acak: CONFIG_UJIAN.acakSoal ? "1" : "0",
        lock: CONFIG_UJIAN.kunciLayarAktif ? "1" : "0"
    }).toString();
    const fullLink = `${baseUrl}?${qs}`;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(fullLink).then(() => {
            document.getElementById("proktorMsg").innerText = "✅ Link Khusus Proktor disalin! Bagikan link ini ke 50 siswa agar waktu & jumlah soal otomatis sama.";
        });
    } else {
        prompt("Salin link ujian khusus di bawah ini:", fullLink);
    }
}

// FUNGSI KUNCI LAYAR FULLSCREEN (ANTI-KELUAR)
function aktifkanFullscreen() {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.msRequestFullscreen) el.msRequestFullscreen();
}

function keluarFullscreen() {
    if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    }
}

function tampilkanKunciOperator(alasan) {
    if (!examIsActive || !CONFIG_UJIAN.kunciLayarAktif) return;
    pelanggaranCount++;
    document.getElementById("lockTitle").innerText = "LAYAR UJIAN TERKUNCI!";
    document.getElementById("lockDesc").innerHTML = `${alasan}<br><br><b>Catatan Peringatan ke-${pelanggaranCount}.</b> Panggil Bapak/Ibu Guru (Operator) untuk memasukkan PIN agar dapat melanjutkan atau keluar ujian.`;
    document.getElementById("inputPinUnlock").value = "";
    document.getElementById("lockErrorMsg").innerText = "";
    document.getElementById("lockOverlay").classList.remove("hidden");
}

function bukaKunciOperatorManual() {
    document.getElementById("lockTitle").innerText = "MENU KELUAR OPERATOR";
    document.getElementById("lockDesc").innerText = "Masukkan PIN Operator untuk keluar dari ruang ujian sebelum selesai.";
    document.getElementById("inputPinUnlock").value = "";
    document.getElementById("lockErrorMsg").innerText = "";
    document.getElementById("lockOverlay").classList.remove("hidden");
}

function bukaKunciLayar(aksi) {
    const pin = document.getElementById("inputPinUnlock").value.trim();
    if (pin !== CONFIG_UJIAN.pinOperator) {
        document.getElementById("lockErrorMsg").innerText = "❌ PIN Operator salah! Coba lagi.";
        return;
    }
    document.getElementById("lockOverlay").classList.add("hidden");
    if (aksi === "lanjut") {
        aktifkanFullscreen();
    } else if (aksi === "keluar") {
        examIsActive = false;
        clearInterval(timerInterval);
        localStorage.removeItem("tka_active_session_v2");
        keluarFullscreen();
        location.reload();
    }
}

// Deteksi keluar dari Fullscreen (tekan ESC / F11)
document.addEventListener("fullscreenchange", () => {
    if (examIsActive && CONFIG_UJIAN.kunciLayarAktif && !document.fullscreenElement) {
        tampilkanKunciOperator("Kamu terdeteksi keluar dari tampilan Layar Penuh (Fullscreen).");
    }
});

// Deteksi pindah tab / buka aplikasi lain (Alt+Tab / tombol Windows)
document.addEventListener("visibilitychange", () => {
    if (examIsActive && CONFIG_UJIAN.kunciLayarAktif && document.hidden) {
        tampilkanKunciOperator("Kamu terdeteksi berpindah tab atau meninggalkan jendela ujian.");
    }
});

// Blokir klik kanan dan shortcut berbahaya selama ujian
document.addEventListener("contextmenu", e => { if (examIsActive && CONFIG_UJIAN.kunciLayarAktif) e.preventDefault(); });
document.addEventListener("keydown", e => {
    if (!examIsActive || !CONFIG_UJIAN.kunciLayarAktif) return;
    if (e.key === "F12" || (e.ctrlKey && ["c","v","u","t","w","n"].includes(e.key.toLowerCase()))) {
        e.preventDefault();
    }
});
window.addEventListener("beforeunload", e => {
    if (examIsActive && CONFIG_UJIAN.kunciLayarAktif) {
        e.preventDefault();
        e.returnValue = "Ujian sedang berlangsung!";
    }
});

function siapkanBankSoal(mapel) {
    let sumber = mapel === "Matematika" ? [...SOAL_MATEMATIKA] : [...SOAL_BINDO];
    if (CONFIG_UJIAN.acakSoal) {
        for (let i = sumber.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [sumber[i], sumber[j]] = [sumber[j], sumber[i]];
        }
    }
    return sumber.slice(0, CONFIG_UJIAN.jumlahSoal);
}

// =========================================================================
// MESIN UTAMA SIMULASI CBT TKA SD 2026 (LOGIN, 30 SOAL, 3D, ANALISIS SD)
// =========================================================================
let activeBank = [];
let activeMapel = "Bahasa Indonesia";
let currentIndex = 0;
let userAnswers = {};
let raguFlags = {};
let pesertaData = { nama: "", nisn: "", kelas: "", mapel: "" };
let timerInterval = null;
let sisaDetik = CONFIG_UJIAN.durasiMenit * 60;
let active3DAnim = null;

window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("headerTitle").innerText = CONFIG_UJIAN.namaPenyelenggara;
    document.getElementById("headerSub").innerText = CONFIG_UJIAN.subJudul;
    muatSettingProktor();

    // Tampilkan hint token jika ada
    const tokenGroup = document.getElementById("groupToken");
    if (!CONFIG_UJIAN.tokenUjian) {
        tokenGroup.classList.add("hidden");
    }

    // Cek apakah ada sesi ujian yang belum selesai di browser ini
    const saved = localStorage.getItem("tka_active_session_v2");
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (parsed.peserta && parsed.peserta.nama && parsed.peserta.mapel) {
                if (confirm(`Ditemukan ujian yang belum selesai atas nama ${parsed.peserta.nama} (${parsed.peserta.mapel}). Lanjutkan mengerjakan?`)) {
                    pesertaData = parsed.peserta;
                    activeMapel = pesertaData.mapel;
                    activeBank = siapkanBankSoal(activeMapel);
                    userAnswers = parsed.answers || {};
                    raguFlags = parsed.ragu || {};
                    sisaDetik = parsed.sisaDetik || (CONFIG_UJIAN.durasiMenit * 60);
                    masukRuangUjian();
                    return;
                } else {
                    localStorage.removeItem("tka_active_session_v2");
                }
            }
        } catch (e) {}
    }
});

function pilihMapelLogin(mapel, el) {
    activeMapel = mapel;
    document.querySelectorAll(".mapel-card").forEach(c => c.classList.remove("selected"));
    el.classList.add("selected");
}

function prosesLoginPeserta() {
    const nama = document.getElementById("inputNama").value.trim();
    const nisn = document.getElementById("inputNisn").value.trim() || "-";
    const kelas = document.getElementById("inputKelas").value.trim();
    const tokenInput = document.getElementById("inputToken").value.trim();

    if (!nama || !kelas) {
        alert("Mohon isi Nama Lengkap dan Kelas / Asal Sekolah terlebih dahulu ya!");
        return;
    }
    if (CONFIG_UJIAN.tokenUjian && tokenInput.toUpperCase() !== CONFIG_UJIAN.tokenUjian.toUpperCase()) {
        alert("Token Ujian salah! Silakan cek kembali token dari Bapak/Ibu Guru.");
        return;
    }

    pesertaData = {
        nama,
        nisn,
        kelas,
        mapel: activeMapel,
        waktuMulai: new Date().toLocaleString("id-ID")
    };
    activeBank = siapkanBankSoal(activeMapel);
    userAnswers = {};
    raguFlags = {};
    sisaDetik = CONFIG_UJIAN.durasiMenit * 60;
    simpanSesiLokal();
    masukRuangUjian();
}

function masukRuangUjian() {
    examIsActive = true;
    if (CONFIG_UJIAN.kunciLayarAktif) aktifkanFullscreen();
    document.getElementById("btnKeluarOperator").classList.remove("hidden");
    document.getElementById("btnSettingProktorHeader").classList.add("hidden");
    document.getElementById("linkAnalisisHeader").classList.add("hidden");
    document.body.classList.add("exam-mode");
    document.getElementById("modalLogin").classList.add("hidden");
    document.getElementById("infoPesertaText").innerText = `${pesertaData.nama} (${pesertaData.kelas} • SMPI AL MUJAHIDIN PAMULANG)`;
    jalankanTimer();
    renderSoal(0);
}

function simpanSesiLokal() {
    localStorage.setItem("tka_active_session_v2", JSON.stringify({
        peserta: pesertaData,
        answers: userAnswers,
        ragu: raguFlags,
        sisaDetik: sisaDetik
    }));
}

// TIMER
function jalankanTimer() {
    clearInterval(timerInterval);
    updateTampilanTimer();
    timerInterval = setInterval(() => {
        sisaDetik--;
        if (sisaDetik % 5 === 0) simpanSesiLokal();
        updateTampilanTimer();
        if (sisaDetik <= 0) {
            clearInterval(timerInterval);
            alert("Waktu ujian sudah habis! Jawabanmu akan dinilai sekarang.");
            selesaiDanNilai();
        }
    }, 1000);
}

function updateTampilanTimer() {
    const m = Math.floor(sisaDetik / 60).toString().padStart(2, "0");
    const d = (sisaDetik % 60).toString().padStart(2, "0");
    document.getElementById("timerDisplay").innerText = `${m}:${d}`;
    if (sisaDetik <= 300) document.getElementById("timerBox").classList.add("warning");
}

function ubahUkuranFont(px, btn) {
    document.querySelectorAll(".btn-font").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("mainSplitArea").style.fontSize = px + "px";
}

// RENDER SOAL SPLIT-SCREEN
function renderSoal(idx) {
    currentIndex = idx;
    const soal = activeBank[idx];

    document.getElementById("nomorSoalBadge").innerText = idx + 1;
    document.getElementById("totalSoalText").innerText = activeBank.length;
    document.getElementById("mapelSoalText").innerText = soal.mapel;

    const btnRagu = document.getElementById("btnRagu");
    if (raguFlags[idx]) {
        btnRagu.classList.add("active");
        btnRagu.innerHTML = "☑ Ragu-Ragu (Aktif)";
    } else {
        btnRagu.classList.remove("active");
        btnRagu.innerHTML = "☐ Ragu-Ragu";
    }

    document.getElementById("btnPrev").disabled = (idx === 0);
    const btnNext = document.getElementById("btnNext");
    if (idx === activeBank.length - 1) {
        btnNext.className = "btn-nav btn-selesai";
        btnNext.innerHTML = "✔ Selesai & Lihat Analisis";
        btnNext.onclick = () => konfirmasiSelesai();
    } else {
        btnNext.className = "btn-nav btn-next";
        btnNext.innerHTML = "Soal Berikutnya ➡";
        btnNext.onclick = () => renderSoal(currentIndex + 1);
    }

    // Panel Kiri: Stimulus + 3D
    const panelStimulus = document.getElementById("panelStimulus");
    let stimHTML = `<div class="stimulus-title">${soal.judulStimulus || "Informasi Soal"}</div>`;
    stimHTML += `<div class="stimulus-text">${soal.stimulusTeks || ""}</div>`;
    if (soal.render3D) {
        stimHTML += `
            <div class="canvas-3d-wrapper" id="container3D">
                <div class="canvas-3d-hint">🖱️ Geser untuk memutar objek 3D • Scroll/Cubit untuk Zoom</div>
            </div>
        `;
    }
    panelStimulus.innerHTML = stimHTML;
    panelStimulus.scrollTop = 0;

    if (soal.render3D) {
        initThreeJS(soal.render3D);
    } else if (active3DAnim) {
        cancelAnimationFrame(active3DAnim);
    }

    // Panel Kanan: Pertanyaan & Opsi
    const panelSoal = document.getElementById("panelSoal");
    let labelTipe = "Pilihan Ganda";
    let instruksi = "Pilihlah satu jawaban yang paling tepat!";
    if (soal.tipe === "MCMA") {
        labelTipe = "Pilihan Ganda Kompleks (Jawaban Lebih dari Satu)";
        instruksi = "Klik pada setiap kotak jawaban yang benar! Jawaban benar lebih dari satu.";
    } else if (soal.tipe === "KATEGORI") {
        labelTipe = "Pilihan Ganda Kompleks - Kategori";
        instruksi = `Pilihlah <b>${soal.labelKolom[0]}</b> atau <b>${soal.labelKolom[1]}</b> untuk setiap baris pernyataan!`;
    }

    let qHTML = `
        <div class="tipe-soal-tag">${labelTipe} • ${soal.kategori}</div>
        <div class="pertanyaan-text">${soal.pertanyaan}</div>
        <div class="instruksi-klik">${instruksi}</div>
    `;

    const savedAns = userAnswers[idx];
    if (soal.tipe === "PG") {
        const huruf = ["A", "B", "C", "D"];
        qHTML += `<div class="opsi-list">`;
        soal.opsi.forEach((teks, i) => {
            const sel = savedAns === i ? "selected" : "";
            qHTML += `
                <div class="opsi-item ${sel}" onclick="pilihPG(${idx}, ${i})">
                    <div class="opsi-marker radio">${huruf[i]}</div>
                    <div>${teks}</div>
                </div>
            `;
        });
        qHTML += `</div>`;
    } else if (soal.tipe === "MCMA") {
        const arr = Array.isArray(savedAns) ? savedAns : [];
        qHTML += `<div class="opsi-list">`;
        soal.opsi.forEach((teks, i) => {
            const checked = arr.includes(i);
            qHTML += `
                <div class="opsi-item ${checked ? "selected" : ""}" onclick="pilihMCMA(${idx}, ${i})">
                    <div class="opsi-marker checkbox">${checked ? "✔" : ""}</div>
                    <div>${teks}</div>
                </div>
            `;
        });
        qHTML += `</div>`;
    } else if (soal.tipe === "KATEGORI") {
        const obj = (savedAns && typeof savedAns === "object") ? savedAns : {};
        qHTML += `
            <table class="tabel-kategori">
                <thead>
                    <tr>
                        <th>Pernyataan</th>
                        <th class="center">${soal.labelKolom[0]}</th>
                        <th class="center">${soal.labelKolom[1]}</th>
                    </tr>
                </thead>
                <tbody>
        `;
        soal.pernyataan.forEach((teks, rIdx) => {
            const val = obj[rIdx];
            qHTML += `
                <tr>
                    <td>${teks}</td>
                    <td class="center"><input type="radio" class="radio-kat" name="kat_${idx}_${rIdx}" ${val === 0 ? "checked" : ""} onchange="pilihKategori(${idx}, ${rIdx}, 0)"></td>
                    <td class="center"><input type="radio" class="radio-kat" name="kat_${idx}_${rIdx}" ${val === 1 ? "checked" : ""} onchange="pilihKategori(${idx}, ${rIdx}, 1)"></td>
                </tr>
            `;
        });
        qHTML += `</tbody></table>`;
    }

    panelSoal.innerHTML = qHTML;
    panelSoal.scrollTop = 0;
}

function pilihPG(qIdx, optIdx) {
    userAnswers[qIdx] = optIdx;
    simpanSesiLokal();
    renderSoal(qIdx);
}

function pilihMCMA(qIdx, optIdx) {
    let arr = Array.isArray(userAnswers[qIdx]) ? [...userAnswers[qIdx]] : [];
    if (arr.includes(optIdx)) arr = arr.filter(x => x !== optIdx);
    else arr.push(optIdx);
    if (arr.length === 0) delete userAnswers[qIdx];
    else userAnswers[qIdx] = arr.sort();
    simpanSesiLokal();
    renderSoal(qIdx);
}

function pilihKategori(qIdx, rIdx, val) {
    let obj = (userAnswers[qIdx] && typeof userAnswers[qIdx] === "object") ? {...userAnswers[qIdx]} : {};
    obj[rIdx] = val;
    userAnswers[qIdx] = obj;
    simpanSesiLokal();
}

function toggleRagu() {
    raguFlags[currentIndex] = !raguFlags[currentIndex];
    simpanSesiLokal();
    renderSoal(currentIndex);
}

function isSoalTerjawab(i) {
    const ans = userAnswers[i];
    const soal = activeBank[i];
    if (ans === undefined || ans === null) return false;
    if (soal.tipe === "MCMA") return Array.isArray(ans) && ans.length > 0;
    if (soal.tipe === "KATEGORI") return Object.keys(ans).length === soal.pernyataan.length;
    return true;
}

function bukaDaftarSoal() {
    const grid = document.getElementById("gridNomorSoal");
    grid.innerHTML = "";
    activeBank.forEach((_, i) => {
        const div = document.createElement("div");
        div.className = "box-nomor";
        if (i === currentIndex) div.classList.add("current");
        if (raguFlags[i]) div.classList.add("ragu");
        else if (isSoalTerjawab(i)) div.classList.add("answered");
        div.innerText = i + 1;
        div.onclick = () => {
            document.getElementById("modalDaftarSoal").classList.add("hidden");
            renderSoal(i);
        };
        grid.appendChild(div);
    });
    document.getElementById("modalDaftarSoal").classList.remove("hidden");
}

// =========================================================================
// ENGINE 3D INTERAKTIF THREE.JS (UNTUK SOAL MATEMATIKA)
// =========================================================================
function initThreeJS(config) {
    if (active3DAnim) cancelAnimationFrame(active3DAnim);
    const container = document.getElementById("container3D");
    if (!container || typeof THREE === "undefined") return;

    const w = container.clientWidth || 400;
    const h = container.clientHeight || 290;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f5f9);

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(5.2, 4.4, 6.2);
    camera.lookAt(0, 0.9, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.78));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.65);
    dirLight.position.set(6, 10, 7);
    scene.add(dirLight);

    const group = new THREE.Group();

    if (config.type === "cube_stack") {
        const geo = new THREE.BoxGeometry(0.95, 0.95, 0.95);
        const mat = new THREE.MeshLambertMaterial({ color: 0x2563eb });
        const edgeGeo = new THREE.EdgesGeometry(geo);
        const edgeMat = new THREE.LineBasicMaterial({ color: 0x0f172a });
        config.cubes.forEach(([x, y, z]) => {
            const m = new THREE.Mesh(geo, mat);
            m.position.set(x - 1, y, z - 1);
            m.add(new THREE.LineSegments(edgeGeo, edgeMat));
            group.add(m);
        });
    } else if (config.type === "hex_prism") {
        const geo = new THREE.CylinderGeometry(config.radius, config.radius, config.height, 6);
        const mat = new THREE.MeshLambertMaterial({ color: 0x0d9488 });
        const m = new THREE.Mesh(geo, mat);
        m.position.y = 1;
        m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a })));
        group.add(m);
    } else if (config.type === "labeled_box") {
        const geo = new THREE.BoxGeometry(2.6, 1.8, 1.8);
        const mat = new THREE.MeshLambertMaterial({ color: 0xd97706 });
        const m = new THREE.Mesh(geo, mat);
        m.position.y = 1;
        m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x451a03 })));
        group.add(m);
    } else if (config.type === "letter_E") {
        const mat = new THREE.MeshLambertMaterial({ color: 0xb45309 });
        const edgeMat = new THREE.LineBasicMaterial({ color: 0x451a03 });
        const parts = [
            { size: [0.6, 3.0, 0.45], pos: [-0.8, 1.5, 0] },  // batang kiri
            { size: [1.6, 0.55, 0.45], pos: [0.25, 2.72, 0] }, // palang atas
            { size: [1.3, 0.55, 0.45], pos: [0.1, 1.5, 0] },   // palang tengah
            { size: [1.6, 0.55, 0.45], pos: [0.25, 0.28, 0] }  // palang bawah
        ];
        parts.forEach(p => {
            const g = new THREE.BoxGeometry(...p.size);
            const m = new THREE.Mesh(g, mat);
            m.position.set(...p.pos);
            m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), edgeMat));
            group.add(m);
        });
    }

    scene.add(group);
    scene.add(new THREE.GridHelper(6, 6, 0x94a3b8, 0xcbd5e1));

    let isDragging = false, prev = { x: 0, y: 0 };
    const start = (x, y) => { isDragging = true; prev = { x, y }; };
    const move = (x, y) => {
        if (!isDragging) return;
        group.rotation.y += (x - prev.x) * 0.012;
        group.rotation.x += (y - prev.y) * 0.012;
        prev = { x, y };
    };
    const end = () => { isDragging = false; };

    renderer.domElement.addEventListener("mousedown", e => start(e.clientX, e.clientY));
    window.addEventListener("mousemove", e => move(e.clientX, e.clientY));
    window.addEventListener("mouseup", end);
    renderer.domElement.addEventListener("touchstart", e => start(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    renderer.domElement.addEventListener("touchmove", e => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    renderer.domElement.addEventListener("touchend", end);
    renderer.domElement.addEventListener("wheel", e => {
        e.preventDefault();
        camera.position.z = Math.min(12, Math.max(3.5, camera.position.z + e.deltaY * 0.005));
    }, { passive: false });

    function animate() {
        active3DAnim = requestAnimationFrame(animate);
        if (!isDragging) group.rotation.y += 0.004;
        renderer.render(scene, camera);
    }
    animate();
}

// =========================================================================
// PENILAIAN & ANALISIS RAMAH ANAK SD
// =========================================================================
function konfirmasiSelesai() {
    const terjawab = activeBank.filter((_, i) => isSoalTerjawab(i)).length;
    const belum = activeBank.length - terjawab;
    let pesan = `Kamu sudah menjawab ${terjawab} dari ${activeBank.length} soal.`;
    if (belum > 0) pesan += `\nMasih ada ${belum} soal yang belum dijawab.`;
    pesan += `\n\nYakin mau menyelesaikan ujian dan melihat hasil analisismu?`;
    if (confirm(pesan)) selesaiDanNilai();
}

function formatJawabanSiswa(soal, ans) {
    if (ans === undefined || ans === null) return "Belum dijawab";
    const huruf = ["A", "B", "C", "D"];
    if (soal.tipe === "PG") return `${huruf[ans]}. ${soal.opsi[ans]}`;
    if (soal.tipe === "MCMA") return Array.isArray(ans) ? ans.map(i => soal.opsi[i]).join(" | ") : "-";
    if (soal.tipe === "KATEGORI") {
        return soal.pernyataan.map((_, r) => ans[r] === undefined ? "-" : soal.labelKolom[ans[r]]).join(", ");
    }
    return "-";
}

function formatKunciBenar(soal) {
    const huruf = ["A", "B", "C", "D"];
    if (soal.tipe === "PG") return `${huruf[soal.kunci]}. ${soal.opsi[soal.kunci]}`;
    if (soal.tipe === "MCMA") return soal.kunci.map(i => soal.opsi[i]).join(" | ");
    if (soal.tipe === "KATEGORI") return soal.kunci.map(v => soal.labelKolom[v]).join(", ");
    return "-";
}

async function selesaiDanNilai() {
    examIsActive = false;
    keluarFullscreen();
    document.getElementById("btnKeluarOperator").classList.add("hidden");
    document.getElementById("linkAnalisisHeader").classList.remove("hidden");
    clearInterval(timerInterval);
    document.body.classList.remove("exam-mode");

    let benarTotal = 0;
    const statKat = {};
    const detailSoal = [];

    activeBank.forEach((soal, idx) => {
        const ans = userAnswers[idx];
        let isCorrect = false;
        if (soal.tipe === "PG") isCorrect = (ans === soal.kunci);
        else if (soal.tipe === "MCMA") isCorrect = Array.isArray(ans) && JSON.stringify([...ans].sort()) === JSON.stringify([...soal.kunci].sort());
        else if (soal.tipe === "KATEGORI" && ans && typeof ans === "object") {
            isCorrect = soal.kunci.every((kVal, rIdx) => ans[rIdx] === kVal);
        }

        if (!statKat[soal.kategori]) statKat[soal.kategori] = { benar: 0, total: 0 };
        statKat[soal.kategori].total++;
        if (isCorrect) {
            benarTotal++;
            statKat[soal.kategori].benar++;
        }

        detailSoal.push({
            no: idx + 1,
            id: soal.id,
            kategori: soal.kategori,
            pertanyaan: soal.pertanyaan,
            benar: isCorrect,
            jawabanSiswa: formatJawabanSiswa(soal, ans),
            kunciBenar: formatKunciBenar(soal),
            pembahasanSD: soal.pembahasanSD
        });
    });

    const skorAkhir = Math.round((benarTotal / activeBank.length) * 100);

    // Pesan Semangat Ramah Anak SD
    let bintang = "⭐⭐⭐";
    let gelar = "Hebat Sekali! Kamu Jagoan TKA!";
    let pesanUtama = `Wah, luar biasa ${pesertaData.nama}! Kamu sudah menguasai hampir semua materi ${activeMapel}. Pertahankan semangat belajarmu ya!`;
    if (skorAkhir >= 90) {
        bintang = "⭐⭐⭐⭐⭐";
        gelar = "Juara Bintang Lima!";
    } else if (skorAkhir >= 75) {
        bintang = "⭐⭐⭐⭐";
        gelar = "Keren! Kamu Sudah Sangat Pintar!";
        pesanUtama = `Bagus sekali, ${pesertaData.nama}! Sedikit latihan lagi di soal yang masih keliru, nilaimu pasti bisa 100!`;
    } else if (skorAkhir >= 60) {
        bintang = "⭐⭐⭐";
        gelar = "Bagus! Terus Berlatih Ya!";
        pesanUtama = `Usahamu sudah baik, ${pesertaData.nama}! Yuk kita lihat bagian mana yang sudah kamu kuasai dan mana yang perlu dilatih lagi di bawah ini.`;
    } else {
        bintang = "⭐⭐";
        gelar = "Tetap Semangat Belajar!";
        pesanUtama = `Jangan sedih ya, ${pesertaData.nama}! Salah saat latihan itu hal biasa supaya kita jadi tahu. Yuk baca pembahasan mudah di bawah ini bersama Ayah, Ibu, atau Guru!`;
    }

    // Ringkasan Kekuatan & Saran Belajar SD
    const kuat = [], latih = [];
    const ringkasKat = [];
    Object.keys(statKat).forEach(k => {
        const persen = Math.round((statKat[k].benar / statKat[k].total) * 100);
        ringkasKat.push({ nama: k, benar: statKat[k].benar, total: statKat[k].total, persen });
        if (persen >= 75) kuat.push(k);
        else latih.push(k);
    });

    let saranSD = "";
    if (kuat.length > 0) {
        saranSD += `🌟 <b>Bagian yang Sudah Kamu Jago:</b> Kamu sudah pintar sekali di materi <b>${kuat.join(", ")}</b>.<br>`;
    }
    if (latih.length > 0) {
        saranSD += `🚀 <b>Bagian yang Yuk Kita Latih Lagi:</b> Coba baca pelan-pelan pembahasan soal di materi <b>${latih.join(", ")}</b> ya. Kalau sudah paham caranya, pasti terasa mudah!`;
    } else {
        saranSD += `🏆 <b>Semua materi sudah kamu kuasai dengan hebat!</b> Kamu siap menghadapi TKA yang sebenarnya!`;
    }

    // Buat Kode Rapor unik & kemas data jawaban agar rapor 30 soal bisa dibuka lagi di rumah
    const kodeRapor = buatKodeRapor();
    const answersById = {};
    const soalIds = activeBank.map((s, idx) => {
        if (userAnswers[idx] !== undefined) answersById[s.id] = userAnswers[idx];
        return s.id;
    });
    const jawabanJson = JSON.stringify({ soalIds, answersById });

    // Simpan ke Riwayat Lokal Browser (agar bisa diakses lagi kapan saja)
    const hasilObj = {
        idHasil: kodeRapor,
        kodeRapor: kodeRapor,
        waktuSelesai: new Date().toLocaleString("id-ID"),
        nama: pesertaData.nama,
        nisn: pesertaData.nisn,
        kelas: pesertaData.kelas,
        mapel: activeMapel,
        skor: skorAkhir,
        benar: benarTotal,
        totalSoal: activeBank.length,
        bintang,
        gelar,
        pesanUtama,
        saranSD,
        kategori: ringkasKat,
        detailSoal,
        jawabanJson
    };

    const riwayat = JSON.parse(localStorage.getItem("tka_riwayat_nilai_v2") || "[]");
    riwayat.unshift(hasilObj);
    localStorage.setItem("tka_riwayat_nilai_v2", JSON.stringify(riwayat));
    localStorage.removeItem("tka_active_session_v2");

    // Tampilkan Modal Rapor Analisis SD
    tampilkanRaporAnalisis(hasilObj);

    // Kirim ke Google Sheets (Anti-Down Auto-Retry)
    const statusCloud = document.getElementById("statusKirimCloud");
    if (CONFIG_UJIAN.gasWebAppUrl && CONFIG_UJIAN.gasWebAppUrl.startsWith("http")) {
        statusCloud.innerHTML = "⏳ Sedang menyimpan nama, nilai, & rapor analisis ke Google Sheets agar bisa dibuka di rumah...";
        const payloadCloud = {
            kodeRapor: kodeRapor,
            nama: hasilObj.nama,
            nisn: hasilObj.nisn,
            kelas: hasilObj.kelas,
            mapel: hasilObj.mapel,
            skor: hasilObj.skor,
            benar: `${hasilObj.benar}/${hasilObj.totalSoal}`,
            kategoriRingkas: ringkasKat.map(r => `${r.nama}: ${r.persen}%`).join(" | "),
            saranSD: saranSD.replace(/<[^>]+>/g, " "),
            detailRingkas: detailSoal.map(d => `${d.no}:${d.benar ? "B" : "S"}`).join(","),
            jawabanJson: jawabanJson
        };
        kirimKeSheetsDenganRetry(CONFIG_UJIAN.gasWebAppUrl, payloadCloud, statusCloud);
    } else {
        statusCloud.innerHTML = "<span style='color:#0284c7'>💾 Nilai & analisis berhasil disimpan di perangkat ini! (Hubungkan Google Sheets di js/config.js jika ingin rekap otomatis online).</span>";
    }
}

function tampilkanRaporAnalisis(h) {
    document.getElementById("modalHasil").classList.remove("hidden");
    document.getElementById("raporStars").innerText = h.bintang;
    document.getElementById("raporGelar").innerText = h.gelar;
    document.getElementById("raporIdentitas").innerText = `${h.nama} • ${h.kelas} • SMPI AL MUJAHIDIN PAMULANG • ${h.mapel}`;
    document.getElementById("raporSkor").innerText = h.skor;
    document.getElementById("raporBenar").innerText = `Benar ${h.benar} dari ${h.totalSoal} soal`;
    const kodeEl = document.getElementById("raporKodeText");
    if (kodeEl) kodeEl.innerText = h.kodeRapor || h.idHasil || "-";
    document.getElementById("raporPesanSD").innerText = h.pesanUtama;
    document.getElementById("raporSaranSD").innerHTML = h.saranSD;

    // Progress Bar per Kategori
    let katHTML = `<h4 style="margin-bottom:10px; color:#1e3a8a;">📊 Peta Kemampuanmu per Materi</h4>`;
    h.kategori.forEach(k => {
        const warna = k.persen >= 75 ? "#16a34a" : (k.persen >= 50 ? "#f59e0b" : "#dc2626");
        const komen = k.persen >= 75 ? "Sudah mantap! 👍" : (k.persen >= 50 ? "Lumayan, sedikit latihan lagi! 💪" : "Yuk pelajari lagi pelan-pelan! 📖");
        katHTML += `
            <div class="kat-row">
                <div class="kat-header">
                    <span>${k.nama}</span>
                    <span style="color:${warna}">${k.persen}% (${k.benar}/${k.total} benar)</span>
                </div>
                <div class="progress-bg"><div class="progress-fill" style="width:${k.persen}%; background:${warna};"></div></div>
                <div class="kat-note">${komen}</div>
            </div>
        `;
    });
    document.getElementById("raporKategoriBox").innerHTML = katHTML;

    // Pembahasan Per Nomor Soal
    let pembHTML = "";
    h.detailSoal.forEach(d => {
        const cls = d.benar ? "benar" : "salah";
        const lbl = d.benar ? "✅ Jawabanmu Benar!" : "❌ Perlu Belajar Lagi";
        pembHTML += `
            <div class="pembahasan-item ${cls}">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <b>Soal Nomor ${d.no} (${d.kategori})</b>
                    <span class="badge-status ${cls}">${lbl}</span>
                </div>
                <div style="font-size:13px; margin-bottom:6px; color:#334155;">${d.pertanyaan}</div>
                <div style="font-size:12px; margin-bottom:4px;"><b>Jawabanmu:</b> ${d.jawabanSiswa}</div>
                ${!d.benar ? `<div style="font-size:12px; color:#15803d; margin-bottom:6px;"><b>Jawaban yang Benar:</b> ${d.kunciBenar}</div>` : ""}
                <div style="font-size:13px; background:#f8fafc; padding:8px 10px; border-radius:6px; color:#0f172a;">
                    💡 <b>Penjelasan Mudah:</b> ${d.pembahasanSD}
                </div>
            </div>
        `;
    });
    document.getElementById("raporPembahasanList").innerHTML = pembHTML;
}

function togglePembahasan() {
    const box = document.getElementById("pembahasanWrapper");
    box.classList.toggle("hidden");
}

async function kirimKeSheetsDenganRetry(url, data, statusEl, percobaan = 1) {
    try {
        await fetch(url, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        statusEl.innerHTML = "<span style='color:#16a34a; font-weight:700;'>✅ Nama, Nilai, & Analisis berhasil tersimpan di Google Sheets!</span>";
    } catch (err) {
        if (percobaan <= 4) {
            const jeda = Math.floor(Math.random() * 2000) + (percobaan * 1200);
            statusEl.innerText = `⚠️ Server sedang ramai, mencoba simpan ulang (${percobaan}/4)...`;
            setTimeout(() => kirimKeSheetsDenganRetry(url, data, statusEl, percobaan + 1), jeda);
        } else {
            statusEl.innerHTML = "<span style='color:#dc2626'>❌ Sinyal terputus saat kirim online, tapi nilaimu tetap aman tersimpan di menu Riwayat Analisis perangkat ini.</span>";
        }
    }
}
