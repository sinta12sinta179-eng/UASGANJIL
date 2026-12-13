//variabel untuk menyimpan potensi makan kucing 
//dengan nilai awal nol(0)
let porsi = 0

// siapkan aset suara di variabel
let suaraMakan = new Audio("gambar/tambah.mp3")
let suaraMain = new Audio("gambar/kurang.mp3")
let suarareset = new Audio("gambar/R.mp3")

function tabung() {
  suaraMakan.currentTime = 0
  suaraMakan.play()
  let teksinput = document.getElementById('input-tabung').value
  let jumlahmakanan = Number(teksinput)
  porsi = porsi + jumlahmakanan
  updateTampilan()  
}

function updateTampilan() {
  // update angka
  document.getElementById('teks-porsi').innerText = porsi

  // INI HARUS DI DALAM FUNGSI, JANGAN DI LUAR!
  if (porsi >= 20) {
    document.getElementById('foto-koin').src = "Gambar/B.jpg"
    document.getElementById('status-koin').innerText = "kaya💎"
  } else if (porsi >= 10) {
    document.getElementById('foto-koin').src = "Gambar/kantong.jpg"
    document.getElementById('status-koin').innerText = "mulai kaya💰"
  } else {
    document.getElementById('foto-koin').src = "Gambar/koin.jpg"
    document.getElementById('status-koin').innerText = "koin💵"
  }
}

function tarik() {
  suaraMain.currentTime = 0
  suaraMain.play()
  let teksinput = document.getElementById('input-tabung').value
  let jumlahmakanan = Number(teksinput)
  porsi = porsi - jumlahmakanan
  updateTampilan()
}

function reset() {
  porsi = 0
  suarareset.currentTime = 0
  suarareset.play()
  updateTampilan()
}