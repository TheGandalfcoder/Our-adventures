// Global variables
let currentMediaIndex = 0;
let mediaItems = [];
let isMusicPlaying = false;

// DOM elements
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const galleryGrid = document.getElementById('galleryGrid');
const momentsTimeline = document.getElementById('momentsTimeline');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxVideo = document.getElementById('lightboxVideo');
const lightboxClose = document.getElementById('lightboxClose');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const lightboxCaption = document.getElementById('lightboxCaption');
const backToTop = document.getElementById('backToTop');
const heartConfetti = document.getElementById('heartConfetti');
const floatingOrbs = document.getElementById('floatingOrbs');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    
    // Load music preference
    loadMusicPreference();
});

// Main initialization function
function initializeWebsite() {
    loadGallery();
    createMomentsCards();
    setupEventListeners();
    setupScrollAnimations();
    setupNavbarScroll();
    setupFloatingOrbs();
    setupBackToTop();
}

// Load gallery from images directory
async function loadGallery() {
    try {
        // Get all media files from the images directory
        const mediaFiles = await getMediaFiles();
        mediaItems = mediaFiles;
        
        // Create gallery items
        createGalleryItems(mediaFiles);
        
        // Add reveal animation class
        setTimeout(() => {
            const galleryItems = document.querySelectorAll('.gallery-item');
            galleryItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('reveal', 'active');
                }, index * 50); // Reduced delay for faster loading
            });
        }, 100); // Reduced initial delay
        
    } catch (error) {
        console.error('Error loading gallery:', error);
        showErrorMessage();
    }
}

// Get media files from images directory
async function getMediaFiles() {
    // Since we can't directly read the directory in client-side JS,
    // we'll create a predefined list based on the files we know exist
    // In a real implementation, this would come from a server-side API
    
    const mediaFiles = [
        // Meeting & Early Dates
        { name: 'IMG_0026.JPG', type: 'image', path: 'images/IMG_0026.JPG', caption: 'Our first meeting' },
        
        // First Trip - London
        { name: 'London (2).JPG', type: 'image', path: 'images/London (2).JPG', caption: 'London Adventure - Tate McRae & COCO bar & grill' },
        { name: 'IMG_0314.JPG', type: 'image', path: 'images/IMG_0314.JPG', caption: 'London memories' },
        { name: 'IMG_0318.JPG', type: 'image', path: 'images/IMG_0318.JPG', caption: 'London exploration' },
        
        // Second Trip - Cheshire Oaks
        { name: 'IMG_0536.JPG', type: 'image', path: 'images/IMG_0536.JPG', caption: 'Cheshire Oaks - Bowling & Mini Golf' },
        { name: 'IMG_0604.JPG', type: 'image', path: 'images/IMG_0604.JPG', caption: 'Shopping adventures' },
        { name: 'IMG_0605.JPG', type: 'image', path: 'images/IMG_0605.JPG', caption: 'More shopping fun' },
        
        // Third Date - Potted Lobster Abersoch
        { name: 'Potted-lobster.JPG', type: 'image', path: 'images/Potted-lobster.JPG', caption: 'Potted Lobster Abersoch - 1 Month Anniversary' },
        
        // Third Trip - Liverpool
        { name: 'Liverpool.JPG', type: 'image', path: 'images/Liverpool.JPG', caption: 'Liverpool Adventure - Go Karting & Bowling' },
        { name: 'Liverpool (2).JPG', type: 'image', path: 'images/Liverpool (2).JPG', caption: 'Liverpool memories' },
        { name: 'Liverpool (3).JPG', type: 'image', path: 'images/Liverpool (3).JPG', caption: 'More Liverpool fun' },
        
        // Fourth Date - The Cliffs Nefyn
        { name: 'The-cliffs-Nefyn.JPG', type: 'image', path: 'images/The-cliffs-Nefyn.JPG', caption: 'The Cliffs Nefyn - 2 Months Anniversary (No dessert drama!)' },
        
        // Other Special Moments
        { name: 'IMG_9837.JPG', type: 'image', path: 'images/IMG_9837.JPG', caption: 'Adventure captured' },
        { name: 'IMG_9838.JPG', type: 'image', path: 'images/IMG_9838.JPG', caption: 'Beautiful memories' },
        
        // Drake & IKEA Adventure
        { name: 'Drake.JPG', type: 'image', path: 'images/Drake.JPG', caption: 'Drake Concert - 3 Months Anniversary' },
        { name: 'Drake.PNG', type: 'image', path: 'images/Drake.PNG', caption: 'IKEA Adventure & Room Makeover' },
        
        // Additional Memories
        { name: 'IMG_0224.JPG', type: 'image', path: 'images/IMG_0224.JPG', caption: 'Beautiful moments' },
        { name: 'IMG_0517.JPG', type: 'image', path: 'images/IMG_0517.JPG', caption: 'Adventure time' },
        { name: 'IMG_0639.JPG', type: 'image', path: 'images/IMG_0639.JPG', caption: 'Special memories' },
        { name: 'IMG_0647.JPG', type: 'image', path: 'images/IMG_0647.JPG', caption: 'More adventures' },
        { name: 'IMG_0803.JPG', type: 'image', path: 'images/IMG_0803.JPG', caption: 'Beautiful moments' },
        { name: 'IMG_9812.JPG', type: 'image', path: 'images/IMG_9812.JPG', caption: 'Adventure captured' },
        { name: 'IMG_9815.JPG', type: 'image', path: 'images/IMG_9815.JPG', caption: 'Special memories' }
    ];
    
    return mediaFiles;
}

// Create gallery items
function createGalleryItems(mediaFiles) {
    galleryGrid.innerHTML = '';
    
    mediaFiles.forEach((file, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item ${file.type}`;
        galleryItem.dataset.index = index;
        galleryItem.dataset.type = file.type; // Add data-type attribute
        
        if (file.type === 'image') {
            galleryItem.innerHTML = `
                <img src="${file.path}" alt="${file.caption}" loading="lazy">
                <div class="gallery-overlay">
                    <div class="gallery-caption">${file.caption}</div>
                </div>
            `;
        } else {
            galleryItem.innerHTML = `
                <video src="${file.path}" preload="metadata">
                    <source src="${file.path}" type="video/mp4">
                </video>
                <div class="gallery-overlay">
                    <div class="gallery-caption">${file.caption}</div>
                </div>
            `;
        }
        
        galleryItem.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(galleryItem);
    });
}

// Create moments timeline cards
function createMomentsCards() {
    const moments = [
        {
            date: 'When we first met',
            title: 'Abersoch Beach Walk',
            description: 'Where we went on a walk to Abersoch beach, made some food and I stayed over'
        },
        {
            date: 'London',
            title: 'Tate McRae Adventure',
            description: 'Where we drove down to London, went for a beautiful meal, saw Tate McRae !!???'
        },
        {
            date: 'Liverpool',
            title: 'Spontaneous Trip',
            description: 'Where we decided at 9am that we were going to Liverpool, went bowling, had some food and went shopping :))'
        },
        {
            date: 'Cheshire Oaks',
            title: 'Chester Adventure',
            description: 'Went to Chester, went mini golfing, bowling and table tennis and got some shopping done'
        },
        {
            date: 'Seagull Attack',
            title: 'Arcade & Movies',
            description: 'Where we went on a nice date to the arcade and movies but I was viciously attacked by 10 seagulls'
        },
        {
            date: 'Drake',
            title: 'Manchester Concert',
            description: 'Where we drove to Manchester and saw Drake in my favourite concert and then went IKEA shopping!!'
        },
        {
            date: 'Holiday!!',
            title: 'Coming Soon...',
            description: '⏳ Loading...'
        }
    ];
    
    if (!momentsTimeline) return;
    
    momentsTimeline.innerHTML = '';
    
    // Create timeline container with proper structure
    const timelineContainer = document.createElement('div');
    timelineContainer.className = 'timeline-container';
    
    moments.forEach((moment, index) => {
        const momentCard = document.createElement('div');
        momentCard.className = 'moment-card';
        momentCard.dataset.index = index;
        
        // Add timeline line connector (except for last item)
        if (index < moments.length - 1) {
            const timelineLine = document.createElement('div');
            timelineLine.className = 'timeline-line';
            timelineLine.dataset.index = index;
            momentCard.appendChild(timelineLine);
        }
        
        momentCard.innerHTML += `
            <div class="moment-content">
                <div class="moment-date">${moment.date}</div>
                <div class="moment-title">${moment.title}</div>
                <div class="moment-description">${moment.description}</div>
            </div>
        `;
        
        // Add click event to open random gallery item
        momentCard.addEventListener('click', () => {
            if (mediaItems.length > 0) {
                const randomIndex = Math.floor(Math.random() * mediaItems.length);
                openLightbox(randomIndex);
            }
        });
        
        timelineContainer.appendChild(momentCard);
    });
    
    momentsTimeline.appendChild(timelineContainer);
    
    // Setup timeline animations
    setupTimelineAnimations();
}

// Setup timeline animations and connections
function setupTimelineAnimations() {
    const timelineCards = document.querySelectorAll('.moment-card');
    const timelineLines = document.querySelectorAll('.timeline-line');
    
    // Create intersection observer for timeline animations
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const index = parseInt(card.dataset.index);
                
                // Animate the card
                card.classList.add('timeline-visible');
                
                // Animate the connecting line after a delay
                setTimeout(() => {
                    const line = card.querySelector('.timeline-line');
                    if (line) {
                        line.classList.add('line-visible');
                    }
                }, 300);
                
                // Add special loading animation for the last card
                if (index === timelineCards.length - 1) {
                    setupLoadingAnimation(card);
                }
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });
    
    // Observe all timeline cards
    timelineCards.forEach(card => {
        timelineObserver.observe(card);
    });
}

// Setup loading animation for the "Coming Soon" card
function setupLoadingAnimation(card) {
    const loadingText = card.querySelector('.moment-description');
    if (!loadingText) return;
    
    const loadingDots = ['⏳', '⏳⏳', '⏳⏳⏳', '⏳⏳⏳⏳'];
    let dotIndex = 0;
    
    const loadingInterval = setInterval(() => {
        loadingText.innerHTML = loadingDots[dotIndex] + ' Coming Soon...';
        dotIndex = (dotIndex + 1) % loadingDots.length;
    }, 500);
    
    // Store the interval ID so we can clear it later if needed
    card.dataset.loadingInterval = loadingInterval;
}

// Setup event listeners
function setupEventListeners() {
    // Music toggle
    musicToggle.addEventListener('click', toggleMusic);
    
    // Gallery filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterGallery(filter);
        });
    });
    
    // Lightbox events
    lightboxClose.addEventListener('click', closeLightboxModal);
    prevBtn.addEventListener('click', showPreviousMedia);
    nextBtn.addEventListener('click', showNextMedia);
    
    // Close lightbox on outside click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightboxModal();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Filter gallery items
function filterGallery(filter) {
    // Update filter button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });
    
    const activeBtn = document.querySelector(`[data-filter="${filter}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.setAttribute('aria-selected', 'true');
    }
    
    // Filter gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.type === filter) {
            item.style.display = 'block';
            item.classList.add('reveal');
        } else {
            item.style.display = 'none';
            item.classList.remove('reveal');
        }
    });
}

// Toggle background music
function toggleMusic() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicToggle.style.opacity = '0.7';
        isMusicPlaying = false;
    } else {
        backgroundMusic.play().catch(e => {
            console.log('Audio autoplay prevented:', e);
        });
        musicToggle.style.opacity = '1';
        isMusicPlaying = true;
    }
}

// Open lightbox
function openLightbox(index) {
    currentMediaIndex = index;
    const mediaItem = mediaItems[index];
    
    if (mediaItem.type === 'image') {
        lightboxImage.src = mediaItem.path;
        lightboxImage.style.display = 'block';
        lightboxVideo.style.display = 'none';
    } else {
        lightboxVideo.src = mediaItem.path;
        lightboxVideo.style.display = 'block';
        lightboxImage.style.display = 'none';
    }
    
    lightboxCaption.textContent = mediaItem.caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Update navigation buttons
    updateNavigationButtons();
}

// Close lightbox
function closeLightboxModal() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Stop video if playing
    if (lightboxVideo.src) {
        lightboxVideo.pause();
        lightboxVideo.currentTime = 0;
    }
}

// Show previous media
function showPreviousMedia() {
    currentMediaIndex = (currentMediaIndex - 1 + mediaItems.length) % mediaItems.length;
    openLightbox(currentMediaIndex);
}

// Show next media
function showNextMedia() {
    currentMediaIndex = (currentMediaIndex + 1) % mediaItems.length;
    openLightbox(currentMediaIndex);
}

// Update navigation buttons
function updateNavigationButtons() {
    prevBtn.style.display = mediaItems.length > 1 ? 'flex' : 'none';
    nextBtn.style.display = mediaItems.length > 1 ? 'flex' : 'none';
}

// Handle keyboard navigation
function handleKeyboardNavigation(e) {
    if (!lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeLightboxModal();
            break;
        case 'ArrowLeft':
            showPreviousMedia();
            break;
        case 'ArrowRight':
            showNextMedia();
            break;
    }
}

// Setup scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });
}

// Setup navbar scroll effect
function setupNavbarScroll() {
    let lastScrollTop = 0;
    let ticking = false;
    
    function updateNavbar() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class for styling
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll (optional)
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });
}

// Setup floating orbs animation
function setupFloatingOrbs() {
    if (!floatingOrbs) return;
    
    // Create more floating orbs for a more animated background
    for (let i = 0; i < 20; i++) { // Increased from 8 to 20 for more animation
        const orb = document.createElement('div');
        orb.className = 'orb';
        orb.style.left = Math.random() * 100 + '%';
        orb.style.top = Math.random() * 100 + '%';
        orb.style.width = Math.random() * 120 + 30 + 'px'; // Varied sizes
        orb.style.height = orb.style.width;
        orb.style.animationDelay = Math.random() * 30 + 's';
        orb.style.animationDuration = (Math.random() * 15 + 25) + 's';
        
        // Add different animation types for variety
        if (i % 3 === 0) {
            orb.classList.add('orb-pulse');
        } else if (i % 3 === 1) {
            orb.classList.add('orb-float');
        } else {
            orb.classList.add('orb-drift');
        }
        
        floatingOrbs.appendChild(orb);
    }
    
    // Add some smaller particles for extra animation
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        floatingOrbs.appendChild(particle);
    }
}

// Setup back to top button
function setupBackToTop() {
    if (!backToTop) return;
    
    let ticking = false;
    
    function updateBackToTop() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateBackToTop);
            ticking = true;
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Show error message if gallery fails to load
function showErrorMessage() {
    galleryGrid.innerHTML = `
        <div class="error-message">
            <h3>Oops! Something went wrong</h3>
            <p>We couldn't load the gallery. Please refresh the page and try again.</p>
        </div>
    `;
}

// Add some extra interactive features
function addExtraFeatures() {
    // Optimized parallax effect with throttling
    let ticking = false;
    let lastScrollY = 0;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelectorAll('.gallery-item');
        
        parallax.forEach((item, index) => {
            // Simplified calculations for better performance
            const speedX = (index % 3 - 1) * 0.15; // Reduced from 0.3
            const speedY = (index % 4 - 1.5) * 0.2; // Reduced from 0.4
            
            // Calculate positions with reduced complexity
            const xPos = scrolled * speedX * 0.05; // Reduced from 0.1
            const yPos = -(scrolled * speedY * 0.05);
            
            // Simplified wave effect
            const waveX = Math.sin(scrolled * 0.001 + index * 0.3) * 8; // Reduced from 15
            const waveY = Math.cos(scrolled * 0.0008 + index * 0.2) * 5; // Reduced from 10
            
            // Apply transform with reduced complexity
            item.style.transform = `translate3d(${xPos + waveX}px, ${yPos + waveY}px, 0)`;
        });
        
        ticking = false;
    }
    
    // Throttled scroll listener
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
    
    // Add click ripple effect
    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Initialize extra features
document.addEventListener('DOMContentLoaded', addExtraFeatures);

// Add CSS for ripple effect and enhanced floating animations
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: fixed;
        border-radius: 50%;
        background: rgba(255, 182, 193, 0.4);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
        z-index: 9999;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .navbar.scrolled {
        background: rgba(26, 11, 26, 0.98);
        box-shadow: 0 2px 20px rgba(233, 30, 99, 0.3);
    }
    
    .error-message {
        text-align: center;
        padding: 60px 20px;
        color: var(--color-highlight);
    }
    
    .error-message h3 {
        margin-bottom: 20px;
    }
    
    /* Enhanced Floating Orbs Background */
    .orb {
        position: absolute;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 182, 193, 0.3) 0%, rgba(233, 30, 99, 0.1) 70%, transparent 100%);
        border: 1px solid rgba(255, 182, 193, 0.2);
        pointer-events: none;
        z-index: -1;
        filter: blur(0.5px);
    }
    
    .orb-pulse {
        animation: orb-pulse 8s ease-in-out infinite;
    }
    
    .orb-float {
        animation: orb-float 12s ease-in-out infinite;
    }
    
    .orb-drift {
        animation: orb-drift 15s ease-in-out infinite;
    }
    
    @keyframes orb-pulse {
        0%, 100% { 
            transform: scale(1) rotate(0deg); 
            opacity: 0.6;
        }
        50% { 
            transform: scale(1.2) rotate(180deg); 
            opacity: 1;
        }
    }
    
    @keyframes orb-float {
        0%, 100% { 
            transform: translateY(0px) translateX(0px) rotate(0deg); 
        }
        25% { 
            transform: translateY(-20px) translateX(10px) rotate(90deg); 
        }
        50% { 
            transform: translateY(-40px) translateX(0px) rotate(180deg); 
        }
        75% { 
            transform: translateY(-20px) translateX(-10px) rotate(270deg); 
        }
    }
    
    @keyframes orb-drift {
        0%, 100% { 
            transform: translateX(0px) translateY(0px) scale(1); 
        }
        33% { 
            transform: translateX(30px) translateY(-15px) scale(1.1); 
        }
        66% { 
            transform: translateX(-20px) translateY(25px) scale(0.9); 
        }
    }
    
    /* Particle Effects */
    .particle {
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(255, 182, 193, 0.6);
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        animation: particle-float 10s linear infinite;
    }
    
    @keyframes particle-float {
        0% {
            transform: translateY(100vh) translateX(0px);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) translateX(100px);
            opacity: 0;
        }
    }
    
    /* Timeline Styling */
    .timeline-container {
        position: relative;
        padding: 2rem 0;
    }
    
    .moment-card {
        position: relative;
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 182, 193, 0.2);
        border-radius: 16px;
        padding: 2rem;
        margin-bottom: 3rem;
        cursor: pointer;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        opacity: 0;
        transform: translateY(30px);
        transform-origin: left center;
    }
    
    .moment-card:hover {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 182, 193, 0.4);
        transform: translateY(-5px) scale(1.02);
        box-shadow: 0 20px 40px rgba(255, 182, 193, 0.15);
    }
    
    .moment-card.timeline-visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .moment-content {
        position: relative;
        z-index: 2;
    }
    
    .moment-date {
        font-size: 0.9rem;
        color: var(--color-accent);
        font-weight: 600;
        margin-bottom: 0.5rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }
    
    .moment-title {
        font-size: 1.5rem;
        color: var(--color-text);
        font-weight: 700;
        margin-bottom: 1rem;
        font-family: 'Playfair Display', serif;
    }
    
    .moment-description {
        font-size: 1rem;
        color: var(--color-text);
        line-height: 1.6;
        opacity: 0.9;
    }
    
    /* Timeline Connecting Lines */
    .timeline-line {
        position: absolute;
        left: 50%;
        top: 100%;
        width: 2px;
        height: 0;
        background: linear-gradient(180deg, var(--color-accent), transparent);
        transform: translateX(-50%);
        transition: height 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1;
    }
    
    .timeline-line.line-visible {
        height: 3rem;
    }
    
    .timeline-line::before {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 12px;
        height: 12px;
        background: var(--color-accent);
        border-radius: 50%;
        box-shadow: 0 0 20px rgba(240, 98, 146, 0.5);
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .timeline-line.line-visible::before {
        opacity: 1;
    }
    
    /* Loading Animation for Coming Soon */
    .moment-card:last-child .moment-description {
        font-family: 'Courier New', monospace;
        color: var(--color-accent);
        font-weight: 600;
    }
    
    /* Timeline Animation Delays */
    .moment-card:nth-child(1) { transition-delay: 0.1s; }
    .moment-card:nth-child(2) { transition-delay: 0.2s; }
    .moment-card:nth-child(3) { transition-delay: 0.3s; }
    .moment-card:nth-child(4) { transition-delay: 0.4s; }
    .moment-card:nth-child(5) { transition-delay: 0.5s; }
    .moment-card:nth-child(6) { transition-delay: 0.6s; }
    .moment-card:nth-child(7) { transition-delay: 0.7s; }
    
    /* Responsive Timeline */
    @media (max-width: 768px) {
        .moment-card {
            margin-bottom: 2rem;
            padding: 1.5rem;
        }
        
        .timeline-line {
            left: 20px;
            transform: none;
        }
        
        .moment-card {
            margin-left: 2rem;
        }
    }
    
    /* Optimized floating animations for gallery items */
    .gallery-item {
        transition: transform 0.2s ease-out, opacity 0.3s ease;
        will-change: transform;
        transform: translateZ(0); /* Force hardware acceleration */
    }
    
    .gallery-item:hover {
        transform: translateY(-5px) scale(1.02) translateZ(0);
        z-index: 10;
    }
    
    /* Simplified floating animation for individual items */
    .gallery-item:nth-child(odd) {
        animation: float-odd 8s ease-in-out infinite;
    }
    
    .gallery-item:nth-child(even) {
        animation: float-even 10s ease-in-out infinite;
    }
    
    @keyframes float-odd {
        0%, 100% { transform: translateY(0px) translateZ(0); }
        50% { transform: translateY(-8px) translateZ(0); }
    }
    
    @keyframes float-even {
        0%, 100% { transform: translateY(0px) translateZ(0); }
        50% { transform: translateY(-12px) translateZ(0); }
    }
    
    /* Smooth scrolling for better parallax effect */
    html {
        scroll-behavior: smooth;
    }
    
    /* Enhanced gallery grid with better spacing for floating effect */
    .gallery-grid {
        perspective: 800px;
        transform-style: preserve-3d;
    }
    
    .gallery-item {
        backface-visibility: hidden;
        transform-style: preserve-3d;
    }
    
    /* Optimize for mobile performance */
    @media (max-width: 768px) {
        .gallery-item {
            animation: none; /* Disable floating on mobile for better performance */
        }
        
        .gallery-item:hover {
            transform: none; /* Disable hover effects on mobile */
        }
        
        /* Reduce background animations on mobile for performance */
        .orb {
            animation-duration: 20s !important;
        }
        
        .particle {
            display: none;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Performance optimization: Lazy load images
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        }, {
            rootMargin: '50px 0px', // Start loading images 50px before they come into view
            threshold: 0.1
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', setupLazyLoading);

// Simplified gallery item animation - removed heavy animations
function animateGalleryItems() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
        // Simple fade-in without heavy transforms
        item.style.opacity = '0';
        item.style.transition = 'opacity 0.4s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
        }, index * 30); // Much faster loading
    });
}

// Call animation after gallery loads - reduced delay
setTimeout(animateGalleryItems, 500); // Reduced from 2000ms to 500ms
