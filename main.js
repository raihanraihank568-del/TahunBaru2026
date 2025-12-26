onload = () =>{
        document.body.classList.remove("container");
};
// Love Particles on Click/Tap
const loveContainer = document.getElementById('love-container');

// Array emoji love (bisa tambahin variasi)
const loveEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💞', '💘'];

// Fungsi untuk membuat love particle
function createLove(x, y) {
    const love = document.createElement('div');
    love.className = 'love-particle';
    
    // Random emoji dari array
    love.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
    
    // Posisi love sesuai klik
    love.style.left = x + 'px';
    love.style.top = y + 'px';
    
    // Random sedikit offset biar ga sama persis posisinya
    const offsetX = (Math.random() - 0.5) * 50;
    love.style.transform = `translateX(${offsetX}px)`;
    
    // Tambahkan ke container
    loveContainer.appendChild(love);
    
    // Hapus setelah animasi selesai (2 detik)
    setTimeout(() => {
        love.remove();
    }, 2000);
}

// Event listener untuk desktop (click)
document.addEventListener('click', (e) => {
    createLove(e.clientX, e.clientY);
});

// Event listener untuk mobile (touch)
document.addEventListener('touchstart', (e) => {
    // Loop untuk multi-touch (bisa tap banyak jari sekaligus)
    for (let i = 0; i < e.touches.length; i++) {
        createLove(e.touches[i].clientX, e.touches[i].clientY);
    }
});
