const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let width;
let height;
let particles = [];

const mouse = {
    x: -1000,
    y: -1000
};

const PARTICLE_COUNT = 110;
const CONNECTION_DISTANCE = 155;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.65,
            vy: (Math.random() - 0.5) * 0.65,
            radius: Math.random() * 1.8 + 1
        });
    }
}

function draw() {
    ctx.clearRect(0, 0, width, height);

    // Обновление положения частиц
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Реакция на курсор
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 170 && distance > 0) {
            const force = (170 - distance) / 170;

            p.x += dx / distance * force * 1.2;
            p.y += dy / distance * force * 1.2;
        }
    });

    // Линии между частицами
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const a = particles[i];
            const b = particles[j];

            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < CONNECTION_DISTANCE) {
                const opacity = (1 - distance / CONNECTION_DISTANCE) * 0.45;

                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);

                ctx.strokeStyle = `rgba(145, 120, 255, ${opacity})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    }

    // Светящиеся частицы
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        ctx.fillStyle = '#b7a3ff';
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#9270ff';
        ctx.fill();
    });

    ctx.shadowBlur = 0;

    requestAnimationFrame(draw);
}

// Движение мыши
window.addEventListener('mousemove', event => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener('mouseout', event => {
    if (!event.relatedTarget) {
        mouse.x = -1000;
        mouse.y = -1000;
    }
});

// Изменение размера окна
window.addEventListener('resize', resizeCanvas);

// Запуск анимации
resizeCanvas();
draw();
