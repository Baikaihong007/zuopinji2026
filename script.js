// 粒子效果
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (particlesContainer) {
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
            particlesContainer.appendChild(particle);
        }
    }
}

// 作品过滤功能
function initWorkFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workItems = document.querySelectorAll('.work-item');

    if (filterBtns.length > 0 && workItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // 移除所有按钮的active类
                filterBtns.forEach(b => b.classList.remove('active'));
                // 添加当前按钮的active类
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                workItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 100);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

// 滚动时的元素渐显效果
function initScrollAnimation() {
    const sections = document.querySelectorAll('.section');

    if (sections.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        sections.forEach(section => {
            observer.observe(section);
        });
    }
}

// 为能力模块添加进度条动画
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');

    if (progressBars.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.style.width;
                    entry.target.style.width = '0';
                    setTimeout(() => {
                        entry.target.style.width = width;
                    }, 300);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        progressBars.forEach(bar => {
            observer.observe(bar);
        });
    }
}

// 添加CSS样式
function addCursorStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .cursor {
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid rgba(74, 157, 151, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
            backdrop-filter: blur(5px);
        }
        
        .cursor-active {
            width: 30px;
            height: 30px;
            border-color: rgba(74, 157, 151, 0.8);
            box-shadow: 0 0 15px rgba(74, 157, 151, 0.5);
        }
    `;
    document.head.appendChild(style);
}

// 添加鼠标跟随效果
function initMouseFollow() {
    // 确保样式已添加
    addCursorStyles();
    
    const cursor = document.createElement('div');
    cursor.classList.add('cursor');
    document.body.appendChild(cursor);

    window.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // 为可点击元素添加鼠标样式变化
    const clickableElements = document.querySelectorAll('a, button, .module-card, .work-item, .skill-item');
    clickableElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-active');
        });
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-active');
        });
    });
}

// 页面加载完成后初始化
window.addEventListener('load', () => {
    // 添加页面加载动画
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
        
        // 页面加载动画完成后再初始化其他功能
        setTimeout(() => {
            createParticles();
            initWorkFilter();
            initScrollAnimation();
            initProgressBars();
            initMouseFollow();
        }, 600);
    }, 100);
});