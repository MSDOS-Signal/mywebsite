document.addEventListener('DOMContentLoaded', function() {
    // 打字效果 - 只在有subtitle元素的页面执行
    const subtitle = document.getElementById('subtitle');
    if (subtitle) {
        const text = '炘灏墨麒麟 | 河北墨麒麟 | 开源万岁 | 开源就是信息化的共产主义';
        let index = 0;
        let isDeleting = false;

        function type() {
            const currentText = text.substring(0, index);
            subtitle.textContent = currentText;

            if (isDeleting) {
                index--;
            } else {
                index++;
            }

            if (index === text.length + 1) {
                isDeleting = true;
                setTimeout(type, 1500); // Pause at the end
            } else if (index === 0) {
                isDeleting = false;
                setTimeout(type, 500); // Pause before starting again
            } else {
                const typingSpeed = isDeleting ? 50 : 150;
                setTimeout(type, typingSpeed);
            }
        }

        type();
    }

    // Set current year in footer
    const year = document.getElementById('year');
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // 数字动画效果
    function animateNumbers() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            if (target && !stat.classList.contains('animated')) {
                stat.classList.add('animated');
                const duration = 2000; // 2秒动画
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current);
                }, 16);
            }
        });
    }

    // 滚动监听，当统计部分进入视口时开始动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                observer.unobserve(entry.target);
            }
        });
    });

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // 添加技能项的悬停效果
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });

    // 添加成就项的点击效果
    const achievementItems = document.querySelectorAll('.achievement-item');
    achievementItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-3px)';
            }, 150);
        });
    });

    // 添加页面加载动画
    const container = document.querySelector('.container');
    if (container) {
        container.style.opacity = '0';
        container.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            container.style.transition = 'all 0.8s ease-out';
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 300);
    }

    // 添加滚动时的视差效果
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.container');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
});

// 全局鼠标轨迹效果 - 在所有页面都执行
(function() {
    let cursorTrails = [];
    const maxTrails = 10;
    let isMouseMoving = false;
    let mouseTimeout;

    document.addEventListener('mousemove', (e) => {
        isMouseMoving = true;
        clearTimeout(mouseTimeout);
        
        // 创建新的轨迹点
        const cursor = document.createElement('div');
        cursor.className = 'cursor-trail';
        cursor.style.left = e.pageX + 'px';
        cursor.style.top = e.pageY + 'px';
        document.body.appendChild(cursor);
        
        cursorTrails.push(cursor);
        
        // 限制轨迹点数量
        if (cursorTrails.length > maxTrails) {
            const oldCursor = cursorTrails.shift();
            if (oldCursor && oldCursor.parentNode) {
                oldCursor.remove();
            }
        }
        
        // 设置鼠标停止移动的检测
        mouseTimeout = setTimeout(() => {
            isMouseMoving = false;
        }, 100);
    });

    // 清理轨迹点
    setInterval(() => {
        if (!isMouseMoving && cursorTrails.length > 0) {
            const cursor = cursorTrails.shift();
            if (cursor && cursor.parentNode) {
                cursor.remove();
            }
        }
    }, 100);
})();

// 添加CSS样式到页面
const style = document.createElement('style');
style.textContent = `
    .cursor-trail {
        position: fixed;
        width: 4px;
        height: 4px;
        background: #64ffda;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: cursorFade 1s linear forwards;
        box-shadow: 0 0 6px #64ffda;
    }
    
    @keyframes cursorFade {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
    
    .container {
        transition: all 0.8s ease-out;
    }
    
    .skill-item {
        transition: all 0.3s ease;
    }
    
    .achievement-item {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    /* 响应式设计 */
    @media (max-width: 768px) {
        .cursor-trail {
            display: none;
        }
    }
`;
document.head.appendChild(style);