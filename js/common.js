// 1. 平滑滚动（锚点跳转）
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 2. 导航栏滚动高亮
window.addEventListener('scroll', function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop();

    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href').split('/').pop();
        if (linkHref === currentPage || (currentPage === 'index.html' && linkHref === '')) {
            link.classList.add('active');
        }
    });
});

// 3. 图片懒加载
document.addEventListener("DOMContentLoaded", function () {
    const lazyImages = document.querySelectorAll('img[data-lazy]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.dataset.lazy;
                    image.removeAttribute('data-lazy');
                    imageObserver.unobserve(image);
                }
            });
        });
        lazyImages.forEach(image => imageObserver.observe(image));
    }
});

// 4. 搜索框功能（关键词搜索：文化、工艺、传承人、体验等）
const searchForm = document.querySelector('.search-container');
const searchInput = document.querySelector('.search-input');

if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const keyword = searchInput.value.trim().toLowerCase();
        if (!keyword) {
            alert('请输入搜索关键词（如：文化、工艺、传承人）');
            return;
        }

        // 搜索关键词映射
        const searchMap = {
            '文化': '../pages/culture/origin.html',
            '历史': '../pages/culture/origin.html',
            '进京记': '../pages/culture/story-detail.html',
            '工艺': '../pages/craft/craft-list.html',
            '制作': '../pages/craft/craft-list.html',
            '萎凋': '../pages/craft/craft-step.html#wither',
            '揉捻': '../pages/craft/craft-step.html#roll',
            '发酵': '../pages/craft/craft-step.html#ferment',
            '传承人': '../pages/inheritor.html',
            '体验': '../pages/experience.html',
            '茶园': '../pages/experience.html'
        };

        // 匹配关键词
        const matchedKey = Object.keys(searchMap).find(key =>
            key.toLowerCase().includes(keyword) || keyword.includes(key.toLowerCase())
        );

        if (matchedKey) {
            window.location.href = searchMap[matchedKey];
        } else {
            alert(`未找到与"${keyword}"相关的内容，请尝试其他关键词`);
        }
        searchInput.value = '';
    });
}

// 5. 页面加载动画
window.addEventListener('load', function () {
    document.body.style.opacity = 0;
    let opacity = 0;
    const timer = setInterval(function () {
        if (opacity >= 1) {
            clearInterval(timer);
        }
        document.body.style.opacity = opacity;
        opacity += 0.1;
    }, 30);
});