function goTo(page) {
    document.querySelector('.card').style.transform = 'scale(0.95)';
    setTimeout(() => {
        window.location.href = page;
    }, 300);
}

document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openBtn');
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            document.querySelector('.card').style.transform = 'rotateY(180deg) scale(0.9)';
            setTimeout(() => {
                window.location.href = 'page3.html';
            }, 600);
        });
    }
});