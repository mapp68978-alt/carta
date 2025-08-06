document.addEventListener('DOMContentLoaded', function () {
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const envelope = document.getElementById('envelope');
    const heartsContainer = document.getElementById('hearts-container');
    const floatingHearts = document.getElementById('floating-hearts');
    const fullscreenLetter = document.getElementById('fullscreen-letter');
    const closeBtn = document.getElementById('close-btn');
    const mainContainer = document.getElementById('main-container');
    const notification = document.getElementById('notification');

    // 🆕 Lista de imágenes
    const heartImages = [
        'img/bad1.jpg',
        'img/bad2.jpg',
        'img/bad3.jpg',
        'img/bad4.jpg',
        'img/bad5.jpg',

    ];

    setTimeout(() => {
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }, 1000);

    function createFloatingHearts() {
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');

            const img = document.createElement('img');
            // 🆕 Imagen aleatoria
            img.src = heartImages[Math.floor(Math.random() * heartImages.length)];
            img.classList.add('bb-heart');

            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.animationDelay = Math.random() * 5 + 's';

            heart.appendChild(img);
            floatingHearts.appendChild(heart);
        }
    }


    function createExtraHearts() {
        const extraHeartsContainer = document.createElement('div');
        extraHeartsContainer.style.position = 'fixed';
        extraHeartsContainer.style.top = '0';
        extraHeartsContainer.style.left = '0';
        extraHeartsContainer.style.width = '100vw';
        extraHeartsContainer.style.height = '100vh';
        extraHeartsContainer.style.pointerEvents = 'none';
        extraHeartsContainer.style.zIndex = '50';
        document.body.appendChild(extraHeartsContainer);

        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.textContent = '❤️';
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heart.style.opacity = '0.7';
            heart.style.animation = `floatHeart ${5 + Math.random() * 5}s ease-in-out infinite`;
            heart.style.animationDelay = (Math.random() * 5) + 's';
            extraHeartsContainer.appendChild(heart);

            // Remover corazones después de 12s para evitar saturar DOM
            setTimeout(() => {
                heart.remove();
            }, 12000);
        }
    }



    function openEnvelope() {
        envelope.classList.add('open');
        mainContainer.classList.add('open-envelope');

        setTimeout(() => {
            fullscreenLetter.classList.add('active');
            document.body.style.overflow = 'hidden';
            createHeartExplosion();
        }, 1000);

        createInitialHearts();
    }

    function closeFullscreenLetter() {
        fullscreenLetter.classList.remove('active');
        document.body.style.overflow = '';

        setTimeout(() => {
            envelope.classList.remove('open');
            mainContainer.classList.remove('open-envelope');
        }, 300);
    }

    envelopeWrapper.addEventListener('click', openEnvelope);
    closeBtn.addEventListener('click', closeFullscreenLetter);

    fullscreenLetter.addEventListener('click', function (e) {
        if (e.target === fullscreenLetter) {
            closeFullscreenLetter();
        }
    });

    function createInitialHearts() {
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart-fall');

                const img = document.createElement('img');
                // 🆕 Imagen aleatoria
                img.src = heartImages[Math.floor(Math.random() * heartImages.length)];
                img.classList.add('bb-heart');
                heart.appendChild(img);

                heart.style.left = Math.random() * 100 + 'vw';
                const size = Math.random() * 70 + 50;
                img.style.width = size + 'px';
                img.style.height = size + 'px';
                const duration = Math.random() * 3 + 2;
                heart.style.animationDuration = duration + 's';

                heartsContainer.appendChild(heart);

                setTimeout(() => {
                    heart.remove();
                }, duration * 1000);
            }, i * 150);
        }
    }

    function createHeartExplosion() {
        const explosionContainer = document.createElement('div');
        explosionContainer.style.position = 'fixed';
        explosionContainer.style.top = '50%';
        explosionContainer.style.left = '50%';
        explosionContainer.style.transform = 'translate(-50%, -50%)';
        explosionContainer.style.zIndex = '100';
        document.body.appendChild(explosionContainer);

        for (let i = 0; i < 50; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart-explosion');

            const img = document.createElement('img');
            // 🆕 Imagen aleatoria
            img.src = heartImages[Math.floor(Math.random() * heartImages.length)];
            img.classList.add('bb-heart');
            img.style.width = '30px';
            img.style.height = '30px';
            heart.appendChild(img);

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 300 + 200;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');

            explosionContainer.appendChild(heart);
        }

        setTimeout(() => {
            explosionContainer.remove();
        }, 1500);
    }

    const specialName = document.querySelector('.special-name');
    setInterval(() => {
        specialName.style.transform = `rotate(${Math.random() * 8 - 4}deg)`;
    }, 2000);

    createFloatingHearts();
    createExtraHearts();

    function playSound() {
        try {
            const context = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = context.createOscillator();
            const gainNode = context.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(context.destination);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(440, context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.3);

            gainNode.gain.setValueAtTime(0.3, context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5);

            oscillator.start();
            oscillator.stop(context.currentTime + 0.5);
        } catch (e) {
            console.log("Audio no soportado en este navegador");
        }
    }

    envelopeWrapper.addEventListener('click', playSound);
});
