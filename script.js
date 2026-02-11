document.addEventListener('DOMContentLoaded', function() {
    const heart = document.querySelector('.heart');
    const rippleContainer = document.querySelector('.ripple-container');
    
    // 添加闪烁效果
    function addGlowEffect() {
        const glow = document.createElement('div');
        glow.classList.add('glow');
        heart.appendChild(glow);
        
        // 动画结束后移除元素
        setTimeout(() => {
            glow.remove();
        }, 1000);
    }
    
    // 定期添加闪烁效果
    setInterval(addGlowEffect, 2000);
    
    // 初始添加一次闪烁效果
    setTimeout(addGlowEffect, 500);
    
    // 监听鼠标移动事件，使爱心跟随鼠标移动
    document.addEventListener('mousemove', function(e) {
        // 计算爱心的中心点位置
        const heartWidth = heart.offsetWidth;
        const heartHeight = heart.offsetHeight;
        
        // 更新爱心位置，保持旋转角度和动画效果不变
        heart.style.position = 'absolute';
        heart.style.left = (e.clientX - heartWidth / 2) + 'px';
        heart.style.top = (e.clientY - heartHeight / 2) + 'px';
        // 只更新位置，不修改transform，保持动画效果
    });
    
    // 监听鼠标点击事件，创建波纹效果
    document.addEventListener('click', function(e) {
        // 创建点击位置的波纹
        const ripple = document.createElement('div');
        ripple.classList.add('ripple');
        
        // 设置波纹的位置和大小
        const size = Math.max(window.innerWidth, window.innerHeight);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - size / 2) + 'px';
        ripple.style.top = (e.clientY - size / 2) + 'px';
        
        // 添加波纹到容器
        rippleContainer.appendChild(ripple);
        
        // 计算点击位置到爱心的距离
        const heartRect = heart.getBoundingClientRect();
        const heartX = heartRect.left + heartRect.width / 2;
        const heartY = heartRect.top + heartRect.height / 2;
        const distance = Math.sqrt(Math.pow(e.clientX - heartX, 2) + Math.pow(e.clientY - heartY, 2));
        
        // 计算波纹传播到爱心的时间（假设波纹速度为200px/s）
        const timeToHeart = distance / 200 * 1000;
        
        // 当波纹传播到爱心时，在爱心上创建波纹效果
        setTimeout(() => {
            const heartRipple = document.createElement('div');
            heartRipple.classList.add('heart-ripple');
            heartRipple.style.width = heart.offsetWidth + 'px';
            heartRipple.style.height = heart.offsetHeight + 'px';
            heart.appendChild(heartRipple);
            
            // 动画结束后移除爱心波纹
            setTimeout(() => {
                heartRipple.remove();
            }, 1000);
        }, timeToHeart);
        
        // 动画结束后移除波纹
        setTimeout(() => {
            ripple.remove();
        }, 2000);
    });
});