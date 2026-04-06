// TUNGGU DOM LOADED
document.addEventListener("DOMContentLoaded", function() {
    console.log("Website Crumble & Co. Siap!");
});

// FUNGSI NAVBAR
function toggleSearch() { document.getElementById('searchBox').style.display = 'block'; }
function closeSearch() { document.getElementById('searchBox').style.display = 'none'; }
function toggleCart() { document.getElementById('cartBox').style.display = 'block'; }
function closeCart() { document.getElementById('cartBox').style.display = 'none'; }

function scrollProduk() {
    document.getElementById('produk').scrollIntoView({ behavior: 'smooth' });
}

// LOGIKA BELI
function beliProduk(nama) {
    alert("Produk " + nama + " berhasil ditambahkan ke keranjang!");
    document.getElementById('cartText').innerText = "1 Item: " + nama;
}

// INPUT GAMBAR (REVISI ANDA)
const inputGambar = document.getElementById('inputGambar');
const previewImage = document.getElementById('previewImage');

inputGambar.addEventListener('change', function() {
    const file = this.files;
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImage.src = e.target.result;
            previewImage.style.display = 'inline-block';
        }
        reader.readAsDataURL(file);
    }
});