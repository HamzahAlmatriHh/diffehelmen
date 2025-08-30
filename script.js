let currentStep = 0;
let isRunning = false;
let values = {};
let autoPlayInterval = null;
let isAutoPlaying = false;
let autoPlaySpeed = 3000;

function calculateValues() {
    const g = parseInt(document.getElementById('g').value);
    const p = parseInt(document.getElementById('p').value);
    const x = parseInt(document.getElementById('x').value);
    const y = parseInt(document.getElementById('y').value);
    const z = Math.floor(Math.random() * (p-2)) + 2;

    const R1 = Math.pow(g, x) % p;
    const R2 = Math.pow(g, z) % p;
    const R3 = Math.pow(g, y) % p;
    
    const K1 = Math.pow(R2, x) % p;
    const K2 = Math.pow(R2, y) % p;
    const K1_eve = Math.pow(R1, z) % p;
    const K2_eve = Math.pow(R3, z) % p;

    return { g, p, x, y, z, R1, R2, R3, K1, K2, K1_eve, K2_eve };
}

function validateAndStart() {
    const g = parseInt(document.getElementById('g').value);
    const p = parseInt(document.getElementById('p').value);
    const x = parseInt(document.getElementById('x').value);
    const y = parseInt(document.getElementById('y').value);

    if (!g || !p || !x || !y || g < 2 || p < 3 || x < 1 || y < 1) {
        alert('يرجى إدخال قيم صحيحة لجميع المعاملات');
        return;
    }

    values = calculateValues();
    startSimulation();
}

// Function to get point on SVG path
function getPointOnPath(pathId, percentage) {
    const path = document.getElementById(pathId);
    if (!path) return { x: 0, y: 0 };
    const pathLength = path.getTotalLength();
    const point = path.getPointAtLength(pathLength * percentage);
    return { x: point.x, y: point.y };
}

const steps = [
    {
        title: "الخطوة 1: Alice تحسب R₁ وترسلها إلى Eve",
        action: () => {
            document.getElementById('aliceCalc').innerHTML = `R₁ = ${values.g}^${values.x} mod ${values.p} = ${values.R1}`;
            document.getElementById('aliceValue').innerHTML = `R₁ = ${values.R1}`;
            document.getElementById('aliceCalc').classList.add('active', 'glow');
            
            setTimeout(() => {
                document.getElementById('arrow1').classList.add('active');
                document.getElementById('arrowHead1').classList.add('active');
                
                const movingR1 = document.getElementById('movingR1');
                movingR1.innerHTML = `R₁ = ${values.R1}`;
                movingR1.classList.add('active');
                
                // Animate along the path
                let startTime = null;
                const duration = 1500; // milliseconds

                function animateR1(currentTime) {
                    if (!startTime) startTime = currentTime;
                    const progress = (currentTime - startTime) / duration;

                    if (progress < 1) {
                        const point = getPointOnPath('arrow1', progress);
                        movingR1.style.left = `${point.x - movingR1.offsetWidth / 2}px`;
                        movingR1.style.top = `${point.y - movingR1.offsetHeight / 2}px`;
                        requestAnimationFrame(animateR1);
                    } else {
                        const point = getPointOnPath('arrow1', 1);
                        movingR1.style.left = `${point.x - movingR1.offsetWidth / 2}px`;
                        movingR1.style.top = `${point.y - movingR1.offsetHeight / 2}px`;
                    }
                }
                requestAnimationFrame(animateR1);

            }, 1000);
        }
    },
    {
        title: "الخطوة 2: Eve تولد R₂ وترسلها إلى Alice",
        action: () => {
            document.getElementById('arrow1').classList.remove('active');
            document.getElementById('arrowHead1').classList.remove('active');
            document.getElementById('movingR1').classList.remove('active');
            document.getElementById('aliceCalc').classList.remove('active', 'glow');
            
            document.getElementById('eveCalc1').innerHTML = `R₂ = ${values.g}^${values.z} mod ${values.p} = ${values.R2}`;
            document.getElementById('eveCalc1').classList.add('active', 'glow');
            
            setTimeout(() => {
                document.getElementById('arrow2').classList.add('active');
                document.getElementById('arrowHead2').classList.add('active');
                
                const movingR2 = document.getElementById('movingR2');
                movingR2.innerHTML = `R₂ = ${values.R2}`;
                movingR2.classList.add('active');

                let startTime = null;
                const duration = 1500; // milliseconds

                function animateR2(currentTime) {
                    if (!startTime) startTime = currentTime;
                    const progress = (currentTime - startTime) / duration;

                    if (progress < 1) {
                        const point = getPointOnPath('arrow2', progress);
                        movingR2.style.left = `${point.x - movingR2.offsetWidth / 2}px`;
                        movingR2.style.top = `${point.y - movingR2.offsetHeight / 2}px`;
                        requestAnimationFrame(animateR2);
                    } else {
                        const point = getPointOnPath('arrow2', 1);
                        movingR2.style.left = `${point.x - movingR2.offsetWidth / 2}px`;
                        movingR2.style.top = `${point.y - movingR2.offsetHeight / 2}px`;
                    }
                }
                requestAnimationFrame(animateR2);

            }, 1000);
        }
    },
    {
        title: "الخطوة 3: Eve ترسل R₂ إلى Bob أيضاً",
        action: () => {
            document.getElementById('arrow2').classList.remove('active');
            document.getElementById('arrowHead2').classList.remove('active');
            document.getElementById('movingR2').classList.remove('active');
            document.getElementById('eveCalc1').classList.remove('active', 'glow');
            
            document.getElementById('eveCalc2').classList.add('active', 'glow');
            
            setTimeout(() => {
                document.getElementById('arrow3').classList.add('active');
                document.getElementById('arrowHead3').classList.add('active');
                
                const movingR2_copy = document.getElementById('movingR2'); // Re-use the R2 element
                movingR2_copy.innerHTML = `R₂ = ${values.R2}`;
                movingR2_copy.classList.add('active');

                let startTime = null;
                const duration = 1500; // milliseconds

                function animateR2Copy(currentTime) {
                    if (!startTime) startTime = currentTime;
                    const progress = (currentTime - startTime) / duration;

                    if (progress < 1) {
                        const point = getPointOnPath('arrow3', progress);
                        movingR2_copy.style.left = `${point.x - movingR2_copy.offsetWidth / 2}px`;
                        movingR2_copy.style.top = `${point.y - movingR2_copy.offsetHeight / 2}px`;
                        requestAnimationFrame(animateR2Copy);
                    } else {
                        const point = getPointOnPath('arrow3', 1);
                        movingR2_copy.style.left = `${point.x - movingR2_copy.offsetWidth / 2}px`;
                        movingR2_copy.style.top = `${point.y - movingR2_copy.offsetHeight / 2}px`;
                    }
                }
                requestAnimationFrame(animateR2Copy);

            }, 1000);
        }
    },
    {
        title: "الخطوة 4: Bob يحسب R₃ ويرسلها إلى Eve",
        action: () => {
            document.getElementById('arrow3').classList.remove('active');
            document.getElementById('arrowHead3').classList.remove('active');
            document.getElementById('movingR2').classList.remove('active');
            document.getElementById('eveCalc2').classList.remove('active', 'glow');
            
            document.getElementById('bobCalc').innerHTML = `R₃ = ${values.g}^${values.y} mod ${values.p} = ${values.R3}`;
            document.getElementById('bobValue').innerHTML = `R₃ = ${values.R3}`;
            document.getElementById('bobCalc').classList.add('active', 'glow');
            
            setTimeout(() => {
                document.getElementById('arrow4').classList.add('active');
                document.getElementById('arrowHead4').classList.add('active');
                
                const movingR3 = document.getElementById('movingR3');
                movingR3.innerHTML = `R₃ = ${values.R3}`;
                movingR3.classList.add('active');

                let startTime = null;
                const duration = 1500; // milliseconds

                function animateR3(currentTime) {
                    if (!startTime) startTime = currentTime;
                    const progress = (currentTime - startTime) / duration;

                    if (progress < 1) {
                        const point = getPointOnPath('arrow4', progress);
                        movingR3.style.left = `${point.x - movingR3.offsetWidth / 2}px`;
                        movingR3.style.top = `${point.y - movingR3.offsetHeight / 2}px`;
                        requestAnimationFrame(animateR3);
                    } else {
                        const point = getPointOnPath('arrow4', 1);
                        movingR3.style.left = `${point.x - movingR3.offsetWidth / 2}px`;
                        movingR3.style.top = `${point.y - movingR3.offsetHeight / 2}px`;
                    }
                }
                requestAnimationFrame(animateR3);

            }, 1000);
        }
    },
    {
        title: "الخطوة 5: حساب المفاتيح المشتركة",
        action: () => {
            document.getElementById('arrow4').classList.remove('active');
            document.getElementById('arrowHead4').classList.remove('active');
            document.getElementById('movingR3').classList.remove('active');
            document.getElementById('bobCalc').classList.remove('active', 'glow');
            
            document.getElementById('aliceFinal').innerHTML = `
                <div class="key-icon">🔑</div>
                <div>K₁ = (${values.R2})^${values.x} mod ${values.p} = ${values.K1}</div>
                <div class="key-label">Alice-Eve Key</div>
            `;
            document.getElementById('aliceFinal').classList.add('glow');
            
            document.getElementById('bobFinal').innerHTML = `
                <div class="key-icon">🔑</div>
                <div>K₂ = (${values.R2})^${values.y} mod ${values.p} = ${values.K2}</div>
                <div class="key-label">Eve-Bob Key</div>
            `;
            document.getElementById('bobFinal').classList.add('glow');
            
            document.getElementById('eveCalc1').innerHTML = `K₁ = (${values.R1})^${values.z} mod ${values.p} = ${values.K1_eve}`;
            document.getElementById('eveCalc2').innerHTML = `K₂ = (${values.R3})^${values.z} mod ${values.p} = ${values.K2_eve}`;
            document.getElementById('eveCalc1').classList.add('glow');
            document.getElementById('eveCalc2').classList.add('glow');
        }
    },
    {
        title: "اكتملت عملية Man-in-the-Middle Attack!",
        action: () => {
            document.getElementById('sharedKeyResult').style.display = 'block';
            document.getElementById('finalResult').innerHTML = `
                <div>🚨 Eve تتحكم في التشفير بين Alice و Bob</div>
                <div>مفتاح Alice-Eve: K₁ = ${values.K1}</div>
                <div>مفتاح Eve-Bob: K₂ = ${values.K2}</div>
                <div style="color: red; margin-top: 10px;">Alice و Bob يعتقدان أن لديهما مفتاح مشترك آمن!</div>
            `;
            document.getElementById('sharedKeyResult').classList.add('pulse');
        }
    }
];

function startSimulation() {
    if (isRunning) return;
    
    isRunning = true;
    currentStep = 0;
    document.querySelector('.btn').disabled = true;
    document.getElementById('nextBtn').disabled = false;
    
    executeStep();
}

function autoPlay() {
    if (!validateInputs()) {
        alert('يرجى إدخال قيم صحيحة لجميع المعاملات');
        return;
    }

    if (!isRunning) {
        values = calculateValues();
        startSimulation();
    }

    isAutoPlaying = true;
    document.getElementById('autoPlayBtn').disabled = true;
    document.getElementById('pauseBtn').disabled = false;
    document.getElementById('nextBtn').disabled = true;
    
    document.getElementById('stepDisplay').style.border = '3px solid #ff4444';
    document.getElementById('stepDisplay').innerHTML += ' <span style="color: #ff4444;">⚡ (تشغيل تلقائي)</span>';

    autoPlayInterval = setInterval(() => {
        if (currentStep < steps.length - 1) {
            nextStep();
        } else {
            pauseAutoPlay();
        }
    }, autoPlaySpeed);
}

function pauseAutoPlay() {
    isAutoPlaying = false;
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
    
    document.getElementById('autoPlayBtn').disabled = false;
    document.getElementById('pauseBtn').disabled = true;
    document.getElementById('nextBtn').disabled = currentStep >= steps.length - 1;
    
    document.getElementById('stepDisplay').style.border = '';
    const stepText = document.getElementById('stepDisplay').innerHTML;
    document.getElementById('stepDisplay').innerHTML = stepText.replace(/ <span style="color: #ff4444;">⚡ \(تشغيل تلقائي\)<\/span>/, '');
}
 
function nextStep() {
    if (currentStep < steps.length - 1) {
        currentStep++;
        executeStep();
    }
    
    if (currentStep >= steps.length - 1) {
        document.getElementById('nextBtn').disabled = true;
        isRunning = false;
    }
}

function executeStep() {
    if (currentStep < steps.length) {
        document.getElementById('stepDisplay').innerHTML = steps[currentStep].title;
        steps[currentStep].action();
    }
}

function resetSimulation() {
    pauseAutoPlay();
    
    currentStep = 0;
    isRunning = false;
    
    document.querySelectorAll('.active, .pulse, .glow').forEach(el => {
        el.classList.remove('active', 'pulse', 'glow');
    });
    
    document.getElementById('aliceCalc').innerHTML = 'R₁ = gˣ mod p';
    document.getElementById('eveCalc1').innerHTML = 'K₁ = (R₁)ᶻ mod p';
    document.getElementById('eveCalc2').innerHTML = 'K₂ = (R₃)ᶻ mod p';
    document.getElementById('bobCalc').innerHTML = 'R₃ = gʸ mod p';
    document.getElementById('aliceValue').innerHTML = 'R₁';
    document.getElementById('bobValue').innerHTML = 'R₃';
    
    document.getElementById('aliceFinal').innerHTML = `
                <div class="key-icon">🔑</div>
                <div>K₁ = (R₂)ˣ mod p</div>
                <div class="key-label">Alice-Eve Key</div>
            `;
    document.getElementById('bobFinal').innerHTML = `
                <div class="key-icon">🔑</div>
                <div>K₂ = (R₂)ʸ mod p</div>
                <div class="key-label">Eve-Bob Key</div>
            `;
    
    document.getElementById('sharedKeyResult').style.display = 'none';
    
    document.querySelector('.btn').disabled = false;
    document.getElementById('nextBtn').disabled = true;
    document.getElementById('autoPlayBtn').disabled = false;
    document.getElementById('pauseBtn').disabled = true;
    
    document.getElementById('stepDisplay').innerHTML = 'أدخل المعاملات واضغط "بدء المحاكاة" أو "تشغيل تلقائي"';
    document.getElementById('stepDisplay').style.border = '';

    // Reset moving values position
    document.getElementById('movingR1').style.left = '0px';
    document.getElementById('movingR1').style.top = '0px';
    document.getElementById('movingR2').style.left = '0px';
    document.getElementById('movingR2').style.top = '0px';
    document.getElementById('movingR3').style.left = '0px';
    document.getElementById('movingR3').style.top = '0px';
}

function validateInputs() {
    const g = parseInt(document.getElementById('g').value);
    const p = parseInt(document.getElementById('p').value);
    const x = parseInt(document.getElementById('x').value);
    const y = parseInt(document.getElementById('y').value);
    
    return g >= 2 && p >= 3 && x >= 1 && y >= 1;
}

window.onload = function() {
    resetSimulation();
};

document.getElementById('g').addEventListener('input', updateButtonStates);
document.getElementById('p').addEventListener('input', updateButtonStates);
document.getElementById('x').addEventListener('input', updateButtonStates);
document.getElementById('y').addEventListener('input', updateButtonStates);

function updateButtonStates() {
    const isValid = validateInputs();
    const startBtn = document.querySelector('.btn');
    const autoPlayBtn = document.getElementById('autoPlayBtn');
    
    if (isValid && !isRunning) {
        startBtn.style.opacity = '1';
        startBtn.disabled = false;
        autoPlayBtn.disabled = false;
    } else if (!isValid) {
        startBtn.style.opacity = '0.7';
        autoPlayBtn.disabled = true;
    }
}
