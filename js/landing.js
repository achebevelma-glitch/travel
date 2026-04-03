// 1. SELECT ALL ELEMENTS AT THE START
const navLinks = document.querySelectorAll('.navbar ul li a');
// Added 'footer' to sections so the Contact link works too
const sections = document.querySelectorAll('section, footer'); 

const emailInput = document.querySelector('.email-input input');
const subscribeBtn = document.querySelector('.btn-subscribe');

const findMoreBtn = document.getElementById('findOutMore');
const playBtn = document.getElementById('playDemo'); // Only define once

const modal = document.getElementById('videoModal');
const closeBtn = document.querySelector('.close-btn');
const videoPlayer = document.getElementById('videoPlayer');

// Store original YouTube URL
const videoSrc = videoPlayer.src;

// --- 2. HIGHLIGHT LOGIC ---
function highlightSection(targetId) {
    const targetSection = document.querySelector(targetId);
    sections.forEach(sec => sec.classList.remove('section-active'));
    
    if (targetSection) {
        targetSection.classList.add('section-active');
        setTimeout(() => {
            targetSection.classList.remove('section-active');
        }, 2000);
    }
}

navLinks.forEach(link => {
    link.addEventListener('click', function() {
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            highlightSection(targetId);
        }
    });
});

// --- 3. EMAIL VALIDATION ---
subscribeBtn.addEventListener('click', (e) => {
    const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    if (!emailPattern.test(emailInput.value)) {
        alert("Please enter a valid email address!");
        e.preventDefault();
    } else {
        alert("Thank you for subscribing!");
    }
});

// --- 4. PRIMARY BUTTON (Scroll to Destinations) ---
findMoreBtn.addEventListener('click', () => {
    document.getElementById('destinations').scrollIntoView({ 
        behavior: 'smooth' 
    });
});

// --- 5. PLAY BUTTON & MODAL LOGIC ---
playBtn.addEventListener('click', () => {
    modal.style.display = 'block';
    // Fix: Use '?' if no parameters exist, otherwise '&'
    const separator = videoSrc.includes('?') ? '&' : '?';
    videoPlayer.src = videoSrc + separator + "autoplay=1"; 
});

const closeModal = () => {
    modal.style.display = 'none';
    videoPlayer.src = ""; // Stop the video
    videoPlayer.src = videoSrc; // Reset source
};

closeBtn.onclick = closeModal;

window.onclick = (event) => {
    if (event.target == modal) {
        closeModal();
    }
};
