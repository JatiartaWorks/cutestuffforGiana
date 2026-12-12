window.onload = () => {

    // =====================================
    // BACKGROUND MUSIC
    // =====================================

    const music = document.getElementById('backgroundMusic');

    music.volume = 0.7;

    // Membuat tombol musik
    const musicButton = document.createElement('button');

    musicButton.innerHTML = '♫ Play Music';

    musicButton.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 20px;
        z-index: 9999;
        padding: 12px 20px;
        border: 1px solid rgba(255,255,255,0.5);
        border-radius: 30px;
        background: rgba(255,255,255,0.15);
        color: white;
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
    `;

    document.body.appendChild(musicButton);

    // Fungsi play dan pause
    musicButton.addEventListener('click', async () => {

        if (music.paused) {
            try {
                await music.play();
                musicButton.innerHTML = '♫ Pause Music';
            } catch (error) {
                console.log('Musik gagal diputar:', error);
            }

        } else {
            music.pause();
            musicButton.innerHTML = '♫ Play Music';
        }

    });

    // Mencoba autoplay
    music.play()
        .then(() => {
            musicButton.innerHTML = '♫ Pause Music';
        })
        .catch((error) => {
            console.log('Autoplay diblokir browser:', error);
            musicButton.innerHTML = '♫ Play Music';
        });

    // Memperbarui tombol ketika musik selesai atau berhenti
    music.addEventListener('pause', () => {
        musicButton.innerHTML = '♫ Play Music';
    });

    music.addEventListener('play', () => {
        musicButton.innerHTML = '♫ Pause Music';
    });


    // =====================================
    // FLOWER ANIMATION
    // =====================================

    setTimeout(() => {

        document.body.classList.remove("not-loaded");

        const titles = ('semangat yaa kerjanya gianaa!!').split('');

        const titleElement = document.getElementById('title');

        let index = 0;

        function appendTitle() {

            if (index < titles.length) {

                titleElement.innerHTML += titles[index];

                index++;

                setTimeout(appendTitle, 300);

            }

        }

        appendTitle();

    }, 1000);

};
