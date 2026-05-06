document.addEventListener('DOMContentLoaded', () => {
    const typeTarget = document.getElementById('whoami-type');
    const heroOutput = document.getElementById('hero-output');
    const text = 'whoami';
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            typeTarget.textContent += text.charAt(index);
            index++;
            setTimeout(typeEffect, 150);
        } else {
            // Wait a bit, then show output
            setTimeout(() => {
                heroOutput.classList.remove('hidden');
            }, 500);
        }
    }

    // Start typing after a short delay
    setTimeout(typeEffect, 1000);

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Offset for navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll reveal for sections
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
});