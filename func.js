/**
 * Animación de la Vela de Halloween
 */
class VelaHalloween {
    constructor() {
        this.canvas = document.getElementById('velaCanvas');
        this.ctx = this.canvas.getContext('2d');
    }

    dibujarVela() {
        // Base de la vela
        this.ctx.fillStyle = '#f5f5dc';
        this.ctx.fillRect(135, 200, 30, 150);

        // Pabilo (mecha)
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(148, 190, 4, 15);
    }

    dibujarLlama(time) {
        const x = 150;
        const y = 180;
        const baseWidth = 25;
        const height = 40;

        // Movimiento natural de la llama
        const osc = Math.sin(time / 100) * 3;
        const colorOsc = Math.floor(150 + Math.sin(time / 80) * 50);

        // Crear gradiente para efecto de fuego
        const gradiente = this.ctx.createRadialGradient(x, y - 10, 5, x, y - 10, 30);
        gradiente.addColorStop(0, `rgb(255,${colorOsc},0)`);
        gradiente.addColorStop(0.4, `rgb(255,${colorOsc - 50},0)`);
        gradiente.addColorStop(1, 'rgba(255,255,255,0)');

        // Dibujar la forma de la llama
        this.ctx.beginPath();
        this.ctx.moveTo(x, y - height);
        this.ctx.bezierCurveTo(x - baseWidth / 2 - osc, y - height / 2, x - baseWidth / 2, y, x, y);
        this.ctx.bezierCurveTo(x + baseWidth / 2, y, x + baseWidth / 2 + osc, y - height / 2, x, y - height);
        this.ctx.closePath();

        this.ctx.fillStyle = gradiente;
        this.ctx.fill();
    }

    animar(time) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.dibujarVela();
        this.dibujarLlama(time);
        requestAnimationFrame((t) => this.animar(t));
    }

    iniciar() {
        this.animar(0);
    }
}

/**
 * Inicialización del documento
 */
document.addEventListener('DOMContentLoaded', () => {
    const vela = new VelaHalloween();
    vela.iniciar();
});
