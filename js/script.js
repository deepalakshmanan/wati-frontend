const toggleBtn = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

toggleBtn.addEventListener("click", () => {
    toggleBtn.classList.toggle("active");
    navMenu.classList.toggle("active");
    mobileMenu.classList.toggle("active");
});

//script for caption
const captions = document.querySelectorAll(".main-caption");
let index = 0;

setInterval(() => {
    captions[index].classList.remove("active");
    index = (index + 1) % captions.length;
    captions[index].classList.add("active");
}, 3000)

//script for show Video
function showVideo(index) {
    const videos = document.querySelectorAll(".video");
    const buttons = document.querySelectorAll(".video-btn");

    videos.forEach(video => {
        video.classList.remove("active");
        video.pause();               // stop other videos
        video.currentTime = 0;       // reset playback
    });
    buttons.forEach(btn => btn.classList.remove("active"));

    videos[index].classList.add("active");
    buttons[index].classList.add("active");

    videos[index].play(); 

    
}

//script for Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;

            const delay = el.getAttribute("data-delay");
            if (delay) {
                el.style.transitionDelay = delay + "ms";
            }

            el.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach(el => {
    observer.observe(el);
});
