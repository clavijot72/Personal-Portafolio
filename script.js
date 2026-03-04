// Particles.js Configuration
particlesJS('particles-js', {
    "particles": {
        "number": { "value": 50, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": ["#7c0a0a", "#b38b4d", "#ff4500"] },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.6, "random": true },
        "size": { "value": 2, "random": true },
        "line_linked": { "enable": false },
        "move": { "enable": true, "speed": 1.5, "direction": "top", "random": true, "straight": false, "out_mode": "out", "bounce": false }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": { "onhover": { "enable": true, "mode": "bubble" }, "onclick": { "enable": true, "mode": "repulse" }, "resize": true },
        "modes": { "bubble": { "distance": 200, "size": 4, "duration": 2, "opacity": 0.8, "speed": 3 }, "repulse": { "distance": 200, "duration": 0.4 } }
    },
    "retina_detect": true
});

// Profile Management
const nameField = document.getElementById('user-name');
const gradeField = document.getElementById('user-grade');
const imgElement = document.getElementById('profile-img');
const fileInput = document.getElementById('image-upload');

// Load saved data
window.onload = () => {
    const savedName = localStorage.getItem('portfolio-name');
    const savedGrade = localStorage.getItem('portfolio-grade');
    const savedImg = localStorage.getItem('portfolio-img');

    if (savedName) nameField.innerText = savedName;
    if (savedGrade) gradeField.innerText = savedGrade;
    if (savedImg) imgElement.src = savedImg;
};

// Save data on change
nameField.addEventListener('blur', () => {
    localStorage.setItem('portfolio-name', nameField.innerText);
});

gradeField.addEventListener('blur', () => {
    localStorage.setItem('portfolio-grade', gradeField.innerText);
});

// Handle Image Upload
fileInput.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
            const dataUrl = event.target.result;
            imgElement.src = dataUrl;
            localStorage.setItem('portfolio-img', dataUrl);
        };
        reader.readAsDataURL(file);
    }
});

// Fibonacci Logic
function generateFibonacci() {
    const n = parseInt(document.getElementById('fib-input').value);
    const output = document.getElementById('fib-output');

    if (isNaN(n) || n <= 0) {
        output.innerText = "Please enter a positive integer.";
        return;
    }

    let a = 0, b = 1;
    let sequence = [];

    for (let i = 0; i < n; i++) {
        sequence.push(a);
        let next = a + b;
        a = b;
        b = next;
    }

    output.innerText = "Sequence: " + sequence.join(', ');
}

// Function to handle showing different simulations (can be expanded)
function showSimulation(type) {
    const detailSection = document.getElementById('fibonacci-detail');
    detailSection.scrollIntoView({ behavior: 'smooth' });
}
