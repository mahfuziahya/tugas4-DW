//ambil data dari local storage
const pengeluaran = JSON.parse(localStorage.getItem("data")) || [];
//render pertama kali ketika halaman dimuat
renderPengeluaran();
function tambahpengeluaran() {
  let nama = document.getElementById("nama").value;
  let nominal = document.getElementById("nominal").value;
  let alert = document.getElementById("alert");

  // validasi if else
  if (nama === "" || nominal === "") {
    alert.classList.remove("hidden");
  } else {
    alert.classList.add("hidden");

    // buat objek pengeluaran baru
    let dataBaru = {
      nama: nama,
      nominal: Number(nominal),
    };
    // tambahkan data baru ke array
    pengeluaran.push(dataBaru);

    // simpan data ke local storage
    localStorage.setItem("data", JSON.stringify(pengeluaran));

    renderPengeluaran();

    //kosongkan inout setelah submit
    document.getElementById("nama").value = "";
    document.getElementById("nominal").value = "";
  }
}
function renderPengeluaran() {
  let container = document.getElementById("listPengeluaran");

  container.innerHTML = "";

  let total = 0;

  // looping array of object
  pengeluaran.forEach(function (item) {
    total += item.nominal;

    container.innerHTML += `
      <div class="item">
        <span>${item.nama}</span>
        <span class="nominal">
          Rp ${item.nominal.toLocaleString("id-ID")}
        </span>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Rp " + total.toLocaleString("id-ID");
}
