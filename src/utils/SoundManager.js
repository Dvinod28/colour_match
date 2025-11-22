class SoundManager {
    constructor() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }

    playTone(freq, type, duration, volume = 0.1) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        gain.gain.setValueAtTime(volume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    playFlip() {
        this.playTone(400, 'sine', 0.1, 0.1);
    }

    playMatch() {
        // C Major Chord
        this.playTone(523.25, 'sine', 0.3, 0.1);
        setTimeout(() => this.playTone(659.25, 'sine', 0.3, 0.1), 50);
        setTimeout(() => this.playTone(783.99, 'sine', 0.3, 0.1), 100);
    }

    playError() {
        this.playTone(150, 'sawtooth', 0.3, 0.05);
    }

    playWin() {
        const notes = [523, 659, 783, 1046];
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, 'sine', 0.2, 0.1), i * 100);
        });
    }
}

export const soundManager = new SoundManager();
