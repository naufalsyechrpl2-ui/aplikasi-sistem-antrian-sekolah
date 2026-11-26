let antrian = [];
let nomorTerakhir = 0;
let nomorDipanggil = null;

function ambilAntrian() {
    const namaInput = document.getElementById("nama");
    const nama = namaInput.value.trim();
    const layanan = document.getElementById("layanan").value;

    if (!nama) {
        alert("Masukkan nama pengunjung!");
        namaInput.focus();
        return;
    }

    nomorTerakhir++;

    const nomor = {
        angka: nomorTerakhir,
        nama: nama,
        layanan: layanan
    };

    antrian.push(nomor);

    document.getElementById("nomorAnda").innerText =
        "A-" + String(nomorTerakhir).padStart(3, "0");

    namaInput.value = "";
    tampilkanAntrian();
}

function tampilkanAntrian() {
    const daftar = document.getElementById("daftarAntrian");
    daftar.innerHTML = "";

    antrian.forEach((item) => {
        const li = document.createElement("li");
        li.textContent =
            "A-" + String(item.angka).padStart(3, "0") +
            " | " + item.nama +
            " | " + item.layanan;
        daftar.appendChild(li);
    });
}

function panggilBerikutnya() {
    if (antrian.length === 0) {
        alert("Tidak ada antrian!");
        return;
    }

    nomorDipanggil = antrian.shift();

    const nomor = "A-" +
        String(nomorDipanggil.angka).padStart(3, "0");

    document.getElementById("nomorSekarang").innerText = nomor;
    tampilkanAntrian();
    ulangPanggilan();
}

function ulangPanggilan() {
    if (!nomorDipanggil) {
        alert("Belum ada nomor yang dipanggil!");
        return;
    }

    if (!("speechSynthesis" in window)) {
        alert("Browser tidak mendukung fitur suara.");
        return;
    }

    const suara = new SpeechSynthesisUtterance(
        "Nomor antrian " + nomorDipanggil.angka +
        ", atas nama " + nomorDipanggil.nama +
        ", layanan " + nomorDipanggil.layanan +
        ", silakan menuju loket."
    );

    suara.lang = "id-ID";
    speechSynthesis.cancel();
    speechSynthesis.speak(suara);
}

function resetAntrian() {
    if (!confirm("Yakin ingin mereset semua antrian?")) return;

    antrian = [];
    nomorTerakhir = 0;
    nomorDipanggil = null;

    document.getElementById("nomorAnda").innerText = "-";
    document.getElementById("nomorSekarang").innerText = "-";
    tampilkanAntrian();
}
