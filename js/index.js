// 首页 Banner 轮播图自动切换
document.addEventListener("DOMContentLoaded", function () {
    const bannerImages = [
        '../images/banner/banner1.jpg',
        '../images/banner/banner2.jpg',
        '../images/banner/banner3.jpg',
        '../images/banner/banner4.jpg',
        '../images/banner/banner5.jpg'
    ];
    const bannerImg = document.querySelector('.banner-img');
    let currentIndex = 0;

    // 初始化第一张图
    bannerImg.src = bannerImages[currentIndex];

    // 自动切换（5秒一次，带淡入淡出效果）
    setInterval(() => {
        currentIndex = (currentIndex + 1) % bannerImages.length;
        bannerImg.style.opacity = 0;
        setTimeout(() => {
            bannerImg.src = bannerImages[currentIndex];
            bannerImg.style.opacity = 1;
        }, 500);
    }, 5000);

    // 核心亮点卡片hover效果增强
    const highlightCards = document.querySelectorAll('.highlight-card');
    highlightCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.boxShadow = '0 15px 30px rgba(139,69,19,0.1)';
            this.querySelector('.highlight-icon').style.transform = 'scale(1.2)';
            this.querySelector('.highlight-icon').style.transition = 'transform 0.3s';
        });
        card.addEventListener('mouseleave', function () {
            this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.08)';
            this.querySelector('.highlight-icon').style.transform = 'scale(1)';
        });
    });
});