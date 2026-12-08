var player = {
    track: "Song 1",
    volume: 50,
    isPlaying: false,
    play: function () {
        this.isPlaying = true;
        console.log("Грає: " + this.track);
    },
    pause: function () {
        this.isPlaying = false;
        console.log("Пауза");
    },
    volumeUp: function () {
        if (this.volume < 100) {
            this.volume += 10;
        }
        console.log("Гучність: " + this.volume);
    },
    volumeDown: function () {
        if (this.volume > 0) {
            this.volume -= 10;
        }
        console.log("Гучність: " + this.volume);
    }
};

player.play();
player.volumeUp();
player.volumeDown();
player.pause();
