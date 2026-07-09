// ==========================================================================
// 1. KONFIGURASI EMOTICON & DAFTAR SIMBOL HATI
// ==========================================================================
const bgContainer = document.getElementById('bg-heart-container');
const heartSymbols = ['💖', '❤️', '💕', '💘', '🌸', '✨', '🥰'];

// ==========================================================================
// 2. EFEK PARTIKEL HATI TERBANG SECARA KONTINU DI BACKGROUND
// ==========================================================================
function createBgHearts() {
    // Spawn 20 partikel hati pertama secara bertahap saat web dimuat
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'bg-heart';
            heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            
            // Set posisi horizontal, kecepatan, dan ukuran acak lewat CSS Variable
            heart.style.setProperty('--left', Math.random() * 100 + '%');
            heart.style.setProperty('--speed', 6 + Math.random() * 6 + 's');
            heart.style.setProperty('--size', 12 + Math.random() * 15 + 'px');
            
            if (bgContainer) {
                bgContainer.appendChild(heart);
            }
            
            // Loop kontinu: Begitu animasi selesai, hapus dan bikin baru lagi
            heart.addEventListener('animationend', () => {
                heart.remove();
                createSingleBgHeart();
            });
        }, i * 300);
    }
}

function createSingleBgHeart() {
    const heart = document.createElement('div');
    heart.className = 'bg-heart';
    heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.setProperty('--left', Math.random() * 100 + '%');
    heart.style.setProperty('--speed', 6 + Math.random() * 6 + 's');
    heart.style.setProperty('--size', 12 + Math.random() * 15 + 'px');
    if (bgContainer) {
        bgContainer.appendChild(heart);
    }
    heart.addEventListener('animationend', () => heart.remove());
}

// Langsung jalankan animasi background
createBgHearts();


// ==========================================================================
// 3. LOGIKA PEMUTARAN AUDIO BACKSOUND ROMANTIS
// ==========================================================================
const audio = document.getElementById('backsound');
const musicControl = document.getElementById('music-control');
let isPlaying = false;

function toggleMusic() {
    if (!audio || !musicControl) return;
    
    if (isPlaying) {
        audio.pause();
        musicControl.innerHTML = "🎵 Play Music";
        musicControl.style.background = "rgba(255, 255, 255, 0.85)";
    } else {
        audio.play().catch(err => console.log("Pemutaran audio diblokir oleh browser, butuh interaksi user."));
        musicControl.innerHTML = "⏸️ Pause Music";
        musicControl.style.background = "#ffccd5";
    }
    isPlaying = !isPlaying;
}


// ==========================================================================
// 4. LOGIKA EFEK KETIKAN TEKS OTOMATIS (TYPING EFFECT)
// ==========================================================================
function runTypingEffect(element) {
    if (!element) return;
    
    // Ambil teks asli dari atribut data-text yang ada di HTML
    const fullText = element.getAttribute('data-text');
    if (!fullText) return;
    
    element.innerHTML = ''; // Kosongkan kontainer sebelum mulai mengetik
    let index = 0;
    
    function type() {
        if (index < fullText.length) {
            element.innerHTML += fullText.charAt(index);
            index++;
            setTimeout(type, 35); // Kecepatan ketikan per huruf (35 milidetik)
        }
    }
    type();
}

// Trigger efek ketikan pertama kali untuk Halaman 1 saat web dibuka
document.addEventListener("DOMContentLoaded", () => {
    const initialText = document.querySelector('#hal1 .type-effect');
    if (initialText) {
        runTypingEffect(initialText);
    }
});


// ==========================================================================
// 5. LOGIKA NAVIGASI HALAMAN & EFEK LEDAKAN HATI (HEART BURST)
// ==========================================================================
function startWeb(current, next) {
    // Supaya musik otomatis berputar begitu Gracely mengklik tombol pertama
    if (!isPlaying) {
        toggleMusic();
    }
    nextPage(current, next);
}

function nextPage(current, next) {
    const currentCard = document.getElementById('hal' + current);
    const nextCard = document.getElementById('hal' + next);
    
    if (!currentCard) return; // Proteksi kalau elemen halaman tidak ditemukan
    
    const btn = currentCard.querySelector('.next-btn');
    
    // Bikin efek ledakan hati tepat di koordinat tombol yang diklik
    if (btn) {
        const rect = btn.getBoundingClientRect();
        const startX = rect.left + window.scrollX + (rect.width / 2);
        const startY = rect.top + window.scrollY + (rect.height / 2);
        
        // Spawn 15 partikel hati meledak secara melingkar
        for (let i = 0; i < 15; i++) {
            const p = document.createElement('div');
            p.className = 'heart-burst-particle';
            p.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            
            p.style.left = startX + 'px';
            p.style.top = startY + 'px';
            
            // Hitung kalkulasi sudut semburan partikel ke segala arah
            const angle = (i / 15) * 2 * Math.PI + (Math.random() - 0.5) * 0.5;
            const distance = 70 + Math.random() * 80;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance - 25; // Tarikan ke atas sedikit
            
            // Masukkan variabel acak ke CSS
            p.style.setProperty('--tx', `${tx}px`);
            p.style.setProperty('--ty', `${ty}px`);
            p.style.setProperty('--p-size', 14 + Math.random() * 10 + 'px');
            p.style.setProperty('--final-scale', 0.2 + Math.random() * 0.5);
            p.style.setProperty('--rot', Math.random() * 360 + 'deg');
            
            document.body.appendChild(p);
            
            // Hapus elemen partikel setelah animasi ledakan selesai (850ms)
            setTimeout(() => p.remove(), 850);
        }
    }

    // Kasih jeda 250ms biar ledakan hatinya kelihatan jelas baru halaman berganti
    setTimeout(() => {
        if (currentCard) {
            currentCard.style.display = 'none';
        }
        if (nextCard) {
            nextCard.style.display = 'block';
            
            // Jalankan ulang efek ketikan teks untuk halaman baru yang aktif
            const nextText = nextCard.querySelector('.type-effect');
            if (nextText) {
                runTypingEffect(nextText);
            }
        }
    }, 250);
}
