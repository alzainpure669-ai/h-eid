document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. INTERACTIVE CANVAS PARTICLE NETWORK
       ========================================= */
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() * 1) - 0.5;
            this.speedY = (Math.random() * 1) - 0.5;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        }
        draw() {
ctx.fillStyle = 'rgba(255, 142, 196, 0.55)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
            
            // Connect particles with lines if they are close
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 255, 204, ${1 - distance/100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    
    initParticles();
    animateParticles();

    /* =========================================
       2. DYNAMIC COUNTDOWN TIMER
       ========================================= */
    // Set this to the target date of your celebration
    const eidDate = new Date("May 27, 2026 00:00:00").getTime(); 

    const timerInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = eidDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("countdown").innerHTML = `
            <div class="time-box">${days}<span>d</span></div>
            <div class="time-box">${hours}<span>h</span></div>
            <div class="time-box">${minutes}<span>m</span></div>
            <div class="time-box">${seconds}<span>s</span></div>
        `;

        if (distance < 0) {
            clearInterval(timerInterval);
            document.getElementById("countdown").innerHTML = "<div class='time-box'>IT'S EID TIME!</div>";
        }
    }, 1000);

    /* =========================================
       3. SECURE TERMINAL DECRYPTION EFFECT
       ========================================= */
    const decryptBtn = document.getElementById('decrypt-btn');
    const terminalOutput = document.getElementById('terminal-output');

    const sequenceLines = [
        "> INITIALIZING EID MAGIC...",
        "> WRAPPING ALL GOOD VIBES...",
        "> OPENING HEARTFELT MESSAGE...",
        "> ------------------------------------",
        "> MESSAGE READY.",
        "> ",
        "> Eid Mubarak to Hala, my favorite best friend!",
        "> You make every day brighter, sweeter, and more fun.",
        "> Thank you for being the amazing person you are. This Eid is for you.",
        "> LOVE AND LAUGHTER FOREVER."
    ];

    decryptBtn.addEventListener('click', () => {
        decryptBtn.disabled = true;
        decryptBtn.textContent = "Processing...";
        terminalOutput.innerHTML = ""; // Clear current terminal
        
        let lineIndex = 0;

        function typeLine() {
            if (lineIndex < sequenceLines.length) {
                const p = document.createElement('p');
                terminalOutput.appendChild(p);
                
                let charIndex = 0;
                const lineStr = sequenceLines[lineIndex];

                const typeInterval = setInterval(() => {
                    p.textContent += lineStr[charIndex];
                    charIndex++;
                    
                    if (charIndex === lineStr.length) {
                        clearInterval(typeInterval);
                        lineIndex++;
                        setTimeout(typeLine, 400); // Wait before next line
                    }
                }, 30); // Typing speed
            } else {
                decryptBtn.textContent = "Sequence Complete";
                decryptBtn.style.color = "#27c93f";
            }
        }
        
        typeLine();
    });
});