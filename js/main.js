window.onload = () => {

    // =====================================
    // BACKGROUND MUSIC
    // =====================================

    const music = document.getElementById('backgroundMusic');

    const shouldPlayMusic = sessionStorage.getItem('playFlowerMusic') === 'true';

    sessionStorage.removeItem('playFlowerMusic');

    if (shouldPlayMusic && music) {
        music.play().catch(() => {

            // Fallback jika browser memblokir autoplay
            document.addEventListener('click', function () {
                music.play();
            }, { once: true });

        });
    }


    // =====================================
    // FLOWER ANIMATION
    // =====================================

    const c = setTimeout(() => {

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

        clearTimeout(c);

    }, 1000);

};