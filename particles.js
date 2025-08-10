// 动态小方块背景效果
class Particle {
    constructor(x, y, size, color, speed) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.color = color;
        this.speed = speed;
        this.originalX = x;
        this.originalY = y;
        this.targetX = x;
        this.targetY = y;
        this.velocityX = 0;
        this.velocityY = 0;
        this.opacity = Math.random() * 0.8 + 0.2;
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.glowIntensity = Math.random() * 0.5 + 0.5;
    }

    update() {
        // 脉冲效果
        this.pulse += this.pulseSpeed;
        this.opacity = 0.3 + Math.sin(this.pulse) * 0.4;

        // 旋转效果
        this.rotation += this.rotationSpeed;

        // 缓慢移动到目标位置
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        this.velocityX += dx * 0.001;
        this.velocityY += dy * 0.001;
        this.velocityX *= 0.95;
        this.velocityY *= 0.95;
        this.x += this.velocityX;
        this.y += this.velocityY;

        // 边界检查
        if (this.x < 0) this.x = 0;
        if (this.x > canvas.width) this.x = canvas.width;
        if (this.y < 0) this.y = 0;
        if (this.y > canvas.height) this.y = canvas.height;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x + this.size/2, this.y + this.size/2);
        ctx.rotate(this.rotation);
        
        // 创建渐变效果
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, this.color.replace(')', ', 0)').replace('rgb', 'rgba'));
        
        ctx.fillStyle = gradient;
        ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
        
        // 添加发光效果
        ctx.shadowColor = this.color;
        ctx.shadowBlur = this.glowIntensity * 10;
        ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
        
        ctx.restore();
    }

    // 设置新的目标位置
    setTarget(x, y) {
        this.targetX = x;
        this.targetY = y;
    }
}

// 二进制代码雨效果
class BinaryRain {
    constructor() {
        this.characters = '01';
        this.drops = [];
        this.fontSize = 14;
        this.columns = Math.floor(canvas.width / this.fontSize);
        this.initDrops();
    }

    initDrops() {
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = {
                x: i * this.fontSize,
                y: Math.random() * canvas.height,
                speed: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.3,
                char: this.characters[Math.floor(Math.random() * this.characters.length)]
            };
        }
    }

    update() {
        this.drops.forEach(drop => {
            drop.y += drop.speed;
            if (drop.y > canvas.height) {
                drop.y = -this.fontSize;
                drop.char = this.characters[Math.floor(Math.random() * this.characters.length)];
                drop.opacity = Math.random() * 0.5 + 0.3;
            }
        });
    }

    draw(ctx) {
        ctx.save();
        ctx.font = `${this.fontSize}px monospace`;
        ctx.textAlign = 'center';
        
        this.drops.forEach(drop => {
            ctx.globalAlpha = drop.opacity;
            ctx.fillStyle = '#00ff00';
            ctx.shadowColor = '#00ff00';
            ctx.shadowBlur = 5;
            ctx.fillText(drop.char, drop.x, drop.y);
        });
        
        ctx.restore();
    }

    resize() {
        this.columns = Math.floor(canvas.width / this.fontSize);
        this.initDrops();
    }
}

// 获取canvas和context
const canvas = document.getElementById('particles-bg');
const ctx = canvas.getContext('2d');

// 设置canvas尺寸
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', () => {
    resizeCanvas();
    if (binaryRain) {
        binaryRain.resize();
    }
});

// 由于canvas是position: fixed，滚动不会影响鼠标位置计算

// 粒子配置
const particles = [];
const particleCount = 400; // 增加粒子数量
const colors = [
    '#4a4a4a', // 深灰色
    '#6a6a6a', // 中灰色
    '#8a8a8a', // 浅灰色
    '#00ff00', // 亮绿色
    '#00cc00', // 深绿色
    '#33ff33', // 浅绿色
    '#00ffff', // 青色
    '#0080ff', // 蓝色
    '#ff0080', // 粉色
    '#ffff00'  // 黄色
];

// 创建粒子
function createParticles() {
    for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = Math.random() * 4 + 1; // 1-5像素
        const color = colors[Math.floor(Math.random() * colors.length)];
        const speed = Math.random() * 0.5 + 0.1;
        
        particles.push(new Particle(x, y, size, color, speed));
    }
}

// 鼠标交互
let mouseX = 0;
let mouseY = 0;
let isMouseMoving = false;
let mouseInCanvas = false;

canvas.addEventListener('mousemove', (e) => {
    // 由于canvas是position: fixed，需要减去滚动偏移量
    mouseX = e.pageX - window.scrollX;
    mouseY = e.pageY - window.scrollY;
    isMouseMoving = true;
    
    // 鼠标移动时，附近的粒子会被吸引
    if (mouseInCanvas) {
        particles.forEach(particle => {
            const dx = mouseX - particle.x;
            const dy = mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                const force = (150 - distance) / 150;
                particle.velocityX += dx * force * 0.015;
                particle.velocityY += dy * force * 0.015;
            }
        });
    }
});

canvas.addEventListener('mouseenter', () => {
    mouseInCanvas = true;
});

canvas.addEventListener('mouseleave', () => {
    isMouseMoving = false;
    mouseInCanvas = false;
});

// 创建聚集点
const attractors = [];
function createAttractors() {
    // 清除旧的聚集点
    attractors.length = 0;
    
    // 创建4-6个聚集点
    const numAttractors = Math.floor(Math.random() * 3) + 4;
    for (let i = 0; i < numAttractors; i++) {
        attractors.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            strength: Math.random() * 0.6 + 0.4,
            radius: Math.random() * 200 + 150,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

// 更新聚集点位置
function updateAttractors() {
    attractors.forEach(attractor => {
        // 缓慢移动聚集点
        attractor.x += (Math.random() - 0.5) * 3;
        attractor.y += (Math.random() - 0.5) * 3;
        
        // 边界检查
        if (attractor.x < 0) attractor.x = 0;
        if (attractor.x > canvas.width) attractor.x = canvas.width;
        if (attractor.y < 0) attractor.y = 0;
        if (attractor.y > canvas.height) attractor.y = canvas.height;
    });
}

// 应用聚集力
function applyAttraction() {
    particles.forEach(particle => {
        let totalForceX = 0;
        let totalForceY = 0;
        
        attractors.forEach(attractor => {
            const dx = attractor.x - particle.x;
            const dy = attractor.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < attractor.radius && distance > 0) {
                const force = (attractor.radius - distance) / attractor.radius * attractor.strength;
                totalForceX += dx * force * 0.001;
                totalForceY += dy * force * 0.001;
                
                // 颜色渐变效果
                if (distance < attractor.radius * 0.3) {
                    particle.color = attractor.color;
                }
            }
        });
        
        particle.velocityX += totalForceX;
        particle.velocityY += totalForceY;
    });
}

// 绘制背景渐变
function drawBackground() {
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 2
    );
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0.1)');
    gradient.addColorStop(0.5, 'rgba(0, 20, 40, 0.1)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// 创建二进制代码雨实例
let binaryRain;

// 主渲染循环
function animate() {
    // 清除画布，使用半透明黑色创建拖尾效果
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制背景渐变
    drawBackground();
    
    // 更新聚集点
    updateAttractors();
    
    // 应用聚集力
    applyAttraction();
    
    // 更新和绘制所有粒子
    particles.forEach(particle => {
        particle.update();
        particle.draw(ctx);
    });
    
    // 更新和绘制二进制代码雨
    if (binaryRain) {
        binaryRain.update();
        binaryRain.draw(ctx);
    }
    
    // 每隔一段时间重新创建聚集点
    if (Math.random() < 0.003) {
        createAttractors();
    }
    
    requestAnimationFrame(animate);
}

// 初始化
createParticles();
createAttractors();
binaryRain = new BinaryRain();
animate();

// 添加一些随机的粒子运动
setInterval(() => {
    particles.forEach(particle => {
        if (Math.random() < 0.15) {
            particle.velocityX += (Math.random() - 0.5) * 3;
            particle.velocityY += (Math.random() - 0.5) * 3;
        }
    });
}, 100);

// 添加颜色变化效果
setInterval(() => {
    particles.forEach(particle => {
        if (Math.random() < 0.01) {
            particle.color = colors[Math.floor(Math.random() * colors.length)];
        }
    });
}, 2000);
