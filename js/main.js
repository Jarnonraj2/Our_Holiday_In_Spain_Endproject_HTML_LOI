// Hamburgermenu
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('.nav-list');
if (hamburger && navList) {
    hamburger.addEventListener('click', () => {
        navList.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navList.contains(e.target)) {
            navList.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Dropdown-menu op mobiel
document.querySelectorAll('.has-dropdown .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            link.parentElement.classList.toggle('active');
        }
    });
});

// Scroll-animaties
const elements = document.querySelectorAll('h1, h2, h3, h4, .timeline-item, .destination-card, .info-card, main p, main li');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    elements.forEach(el => observer.observe(el));
} else {
    elements.forEach(el => el.classList.add('animate'));
}

// Tijdlijn-foto koppeling (data-event systeem)
const timelineItems = document.querySelectorAll('.timeline-item[data-event]');
if (timelineItems.length) {
    const photoMap = {};
    
    document.querySelectorAll('.photo-item[data-event]').forEach(photo => {
        const event = photo.getAttribute('data-event');
        if (!photoMap[event]) photoMap[event] = [];
        photoMap[event].push(photo);
    });
    
    timelineItems.forEach(item => {
        const event = item.getAttribute('data-event');
        const photos = photoMap[event];
        if (!photos) return;
        
        const highlight = () => photos.forEach(p => p.classList.add('linked-hover'));
        const unhighlight = () => photos.forEach(p => p.classList.remove('linked-hover'));
        
        item.addEventListener('mouseenter', highlight);
        item.addEventListener('mouseleave', unhighlight);
        item.addEventListener('focus', highlight);
        item.addEventListener('blur', unhighlight);
        item.addEventListener('click', () => {
            Object.values(photoMap).flat().forEach(p => p.classList.remove('linked-hover-persist'));
            photos.forEach(p => p.classList.add('linked-hover-persist'));
        });
    });
}
