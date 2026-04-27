function nextScreen(current) {
    const currentScreen = document.getElementById(`screen${current}`);
    const nextScreen = document.getElementById(`screen${current + 1}`);
    
    // Inicia la música de Richard Marx al pasar de la pantalla 0 a la 1
    if (current === 0) {
        const audio = document.getElementById('audioSurprise');
        audio.play().catch(e => console.log("Esperando interacción para audio"));
    }

    currentScreen.classList.add('hidden');
    
    setTimeout(() => {
        currentScreen.style.display = 'none';
        nextScreen.style.display = 'flex';
        setTimeout(() => {
            nextScreen.classList.remove('hidden');
        }, 50);
    }, 600);
}

// Lluvia automática desde arriba
function createHeart() {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💗';
    heart.style.left = Math.random() * 100 + 'vw'; 
    heart.style.fontSize = Math.random() * 15 + 20 + 'px';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

// Efecto al deslizar el dedo (Corazones táctiles)
function createHeartAt(x, y) {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = (x - 15) + 'px';
    heart.style.top = (y - 15) + 'px';
    heart.style.fontSize = '25px';
    heart.style.animationName = 'fallTouch';
    heart.style.animationDuration = '1.2s';
    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 1200);
}

// Escucha el movimiento del dedo
document.addEventListener('touchmove', (e) => {
    createHeartAt(e.touches[0].clientX, e.touches[0].clientY);
});

setInterval(createHeart, 300);
