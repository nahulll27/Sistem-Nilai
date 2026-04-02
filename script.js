function tambahData() {
  // Ambil elemen
  const namaInput = document.getElementById("nama");
  const tugasInput = document.getElementById("tugas");
  const utsInput = document.getElementById("uts");
  const uasInput = document.getElementById("uas");

  // Ambil nilai
  const nama = namaInput.value.trim();
  const nTugas = parseFloat(tugasInput.value) || 0;
  const nUTS = parseFloat(utsInput.value) || 0;
  const nUAS = parseFloat(uasInput.value) || 0;

  // Validasi input nama
  if (!nama) {
    alert("Nama mahasiswa tidak boleh kosong!");
    return;
  }

  // Hitung Nilai Akhir (Tugas 30%, UTS 30%, UAS 40%)
  const nilaiAkhir = nTugas * 0.3 + nUTS * 0.3 + nUAS * 0.4;

  // Tentukan Grade & Class Badge
  let grade, badgeClass;
  if (nilaiAkhir >= 85) {
    grade = "A";
    badgeClass = "badge-a";
  } else if (nilaiAkhir >= 75) {
    grade = "B";
    badgeClass = "badge-b";
  } else if (nilaiAkhir >= 60) {
    grade = "C";
    badgeClass = "badge-c";
  } else {
    grade = "D";
    badgeClass = "badge-d";
  }

  // Buat baris tabel baru
  const tabel = document.getElementById("tabelNilai");
  const row = document.createElement("tr");

  row.innerHTML = `
        <td><strong>${nama}</strong></td>
        <td>${nTugas}</td>
        <td>${nUTS}</td>
        <td>${nUAS}</td>
        <td>${nilaiAkhir.toFixed(2)}</td>
        <td><span class="badge ${badgeClass}">${grade}</span></td>
        <td><button class="btn-delete" onclick="this.parentElement.parentElement.remove()">Hapus</button></td>
    `;

  tabel.appendChild(row);

  // Reset Form dengan elegan
  namaInput.value = "";
  tugasInput.value = "";
  utsInput.value = "";
  uasInput.value = "";
  namaInput.focus();
}
