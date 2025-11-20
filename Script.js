const sound = [
    "Applause", "Birds", "Tada", "Frog", "Wrong"
];


sound.forEach(sound => {
    const btn = document.createElement('button')
    btn.classList.add('btn')
    btn.innerText = sound;

    btn.addEventListener("click", () => {
        stopsSong()
        document.getElementById(sound).play()
    })

    document.getElementById('button').appendChild(btn);

});


function stopsSong() {
    sound.forEach(sound => {
        const song = document.getElementById
            (sound)

        song.pause();
        song.currentTime = 0;

    });
};