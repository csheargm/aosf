// Main AOSF website JavaScript

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add typing effect to hero title
    addTypingEffect();
    
    // Animate stats on scroll
    animateStats();
});

// Typing effect for hero title
function addTypingEffect() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    
    const originalText = title.innerHTML;
    title.innerHTML = '';
    title.style.visibility = 'visible';
    
    let index = 0;
    const speed = 30;
    
    function typeWriter() {
        if (index < originalText.length) {
            if (originalText.substring(index, index + 6) === '<span ') {
                const spanEnd = originalText.indexOf('</span>', index) + 7;
                title.innerHTML += originalText.substring(index, spanEnd);
                index = spanEnd;
            } else {
                title.innerHTML += originalText.charAt(index);
                index++;
            }
            setTimeout(typeWriter, speed);
        }
    }
    
    setTimeout(typeWriter, 500);
}

// Animate statistics when they come into view
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const targetValue = stat.textContent;
                
                if (targetValue.includes('%')) {
                    animatePercentage(stat, targetValue);
                } else if (targetValue.includes('$')) {
                    animateCurrency(stat, targetValue);
                } else {
                    animateNumber(stat, targetValue);
                }
                
                observer.unobserve(stat);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
}

function animatePercentage(element, target) {
    const match = target.match(/(\d+)-?(\d+)?%/);
    if (!match) return;
    
    const startNum = parseInt(match[1]);
    const endNum = match[2] ? parseInt(match[2]) : startNum;
    
    let current = 0;
    const increment = Math.ceil(endNum / 30);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= startNum) {
            clearInterval(timer);
            element.textContent = target;
        } else {
            element.textContent = current + '%';
        }
    }, 50);
}

function animateCurrency(element, target) {
    const match = target.match(/\$(\d+\.?\d*)/);
    if (!match) return;
    
    const targetNum = parseFloat(match[1]);
    let current = 0;
    const increment = targetNum / 30;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetNum) {
            clearInterval(timer);
            element.textContent = target;
        } else {
            element.textContent = '$' + current.toFixed(1) + 'B+';
        }
    }, 50);
}

function animateNumber(element, target) {
    const match = target.match(/(\d+)/);
    if (!match) return;
    
    const targetNum = parseInt(match[1]);
    let current = 0;
    const increment = Math.ceil(targetNum / 30);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetNum) {
            clearInterval(timer);
            element.textContent = target;
        } else {
            element.textContent = current + '%';
        }
    }, 50);
}