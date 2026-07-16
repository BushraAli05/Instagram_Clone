// ========== SCREEN NAVIGATION ==========
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });

    document.getElementById('screen-' + screenName).classList.remove('hidden');

    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const navMap = {
        'home': 0,
        'explore': 1,
        'profile': 4
    };

    const navIndex = navMap[screenName];
    if (navIndex !== undefined) {
        document.querySelectorAll('.nav-item')[navIndex].classList.add('active');
    }

    document.querySelector('.screen:not(.hidden)').scrollTop = 0;
}

// ========== LIKE BUTTON ==========
document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.classList.toggle('liked');

        const svg = this.querySelector('svg');
        if (this.classList.contains('liked')) {
            svg.style.fill = '#ed4956';
            svg.style.stroke = '#ed4956';
        } else {
            svg.style.fill = 'none';
            svg.style.stroke = 'currentColor';
        }
    });
});

// ========== PROFILE TABS ==========
function switchTab(btn) {
    document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('active');
    });
    btn.classList.add('active');
}

// ========== COMMENT INPUT ==========
document.querySelectorAll('.post-add-comment input').forEach(input => {
    input.addEventListener('input', function() {
        const btn = this.nextElementSibling;
        if (this.value.trim()) {
            btn.style.opacity = '1';
        } else {
            btn.style.opacity = '0.3';
        }
    });
});

// ========== DOUBLE TAP LIKE ==========
document.querySelectorAll('.post-image').forEach(img => {
    let lastTap = 0;
    img.addEventListener('click', function(e) {
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap;
        if (tapLength < 300 && tapLength > 0) {
            const likeBtn = this.closest('.post').querySelector('.like-btn');
            likeBtn.classList.add('liked');
            const svg = likeBtn.querySelector('svg');
            svg.style.fill = '#ed4956';
            svg.style.stroke = '#ed4956';
        }
        lastTap = currentTime;
    });
});