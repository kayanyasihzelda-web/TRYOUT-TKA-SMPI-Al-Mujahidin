// =========================================================================
// GOOGLE APPS SCRIPT: SIMPAN & CEK RAPOR ANALISIS TKA SD 2026 (VERSI 4)
// - Aman untuk 50+ peserta serentak (LockService anti-tabrakan)
// - Siswa di rumah bisa cek rapor & pembahasan 30 soal pakai Kode Rapor / NISN / Nama
// - Rekap seluruh kelas terkunci PIN Guru
// =========================================================================

// Ubah PIN Guru ini jika Anda mengganti pinOperator di js/config.js
var PIN_GURU = "123456";

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Rekap_TKA_2026");
  if (!sheet) {
    sheet = ss.insertSheet("Rekap_TKA_2026");
    sheet.appendRow([
      "Waktu Selesai",
      "Kode Rapor",
      "Nama Peserta",
      "NISN / No Absen",
      "Kelas / Sekolah",
      "Mata Pelajaran",
      "Nilai Akhir",
      "Jumlah Benar",
      "Analisis Per Materi",
      "Saran Belajar Ramah SD",
      "Detail Nomor",
      "Data Jawaban JSON"
    ]);
    sheet.getRange("A1:L1").setFontWeight("bold").setBackground("#1e3a8a").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Menerima kiriman hasil ujian dari website GitHub Pages
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var sheet = getOrCreateSheet();
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm"),
      data.kodeRapor || "-",
      data.nama || "-",
      String(data.nisn || "-"),
      data.kelas || "-",
      data.mapel || "-",
      data.skor || 0,
      data.benar || "-",
      data.kategoriRingkas || "-",
      data.saranSD || "-",
      data.detailRingkas || "-",
      data.jawabanJson || "{}"
    ]);
    return ContentService.createTextOutput(JSON.stringify({ status: "success", kodeRapor: data.kodeRapor }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Melayani permintaan Cek Rapor Siswa di Rumah (?mode=siswa&q=...) & Rekap Guru (?mode=guru&pin=...)
function doGet(e) {
  try {
    var sheet = getOrCreateSheet();
    var rows = sheet.getDataRange().getValues();
    var mode = (e && e.parameter && e.parameter.mode) ? e.parameter.mode : "siswa";

    // MODE 1: REKAP SELURUH KELAS (KHUSUS GURU DENGAN PIN)
    if (mode === "guru") {
      var pin = (e && e.parameter && e.parameter.pin) ? String(e.parameter.pin).trim() : "";
      if (pin !== PIN_GURU) {
        return ContentService.createTextOutput(JSON.stringify({ status: "unauthorized", message: "PIN Guru salah!" }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      var allData = [];
      for (var i = rows.length - 1; i >= 1; i--) {
        allData.push(mapRowToObj(rows[i]));
      }
      return ContentService.createTextOutput(JSON.stringify({ status: "ok", data: allData }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // MODE 2: CEK RAPOR PRIBADI SISWA DI RUMAH (HANYA DATA SISWA TERSEBUT)
    var q = (e && e.parameter && e.parameter.q) ? String(e.parameter.q).trim().toLowerCase() : "";
    if (!q || q.length < 2) {
      return ContentService.createTextOutput(JSON.stringify({ status: "empty", data: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var matched = [];
    for (var j = rows.length - 1; j >= 1; j--) {
      var kode = String(rows[j][1] || "").trim().toLowerCase();
      var nama = String(rows[j][2] || "").trim().toLowerCase();
      var nisn = String(rows[j][3] || "").trim().toLowerCase();

      var isMatch = (kode === q) || (nisn !== "-" && nisn !== "" && nisn === q) || (nama === q);
      if (isMatch) {
        matched.push(mapRowToObj(rows[j]));
      }
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "ok", data: matched }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function mapRowToObj(r) {
  return {
    waktu: r[0] ? String(r[0]) : "-",
    kodeRapor: String(r[1] || "-"),
    nama: String(r[2] || "-"),
    nisn: String(r[3] || "-"),
    kelas: String(r[4] || "-"),
    mapel: String(r[5] || "-"),
    skor: Number(r[6] || 0),
    benar: String(r[7] || "-"),
    kategoriRingkas: String(r[8] || "-"),
    saranSD: String(r[9] || "-"),
    detailRingkas: String(r[10] || "-"),
    jawabanJson: String(r[11] || "{}")
  };
}
