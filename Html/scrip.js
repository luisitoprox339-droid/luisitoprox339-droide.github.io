// Variable global para guardar la respuesta correcta del problema actual
let currentAnswer = 0;

// 1. Mostrar la hora
function updateTime() {
    const timeEl = document.getElementById('currentTime');
    if (timeEl) {
        timeEl.innerText = new Date().toUTCString();
    }
}
setInterval(updateTime, 1000);
updateTime();

// 2. Sistema de navegación por pestañas
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');

    if (tabId === 'ejercicios') {
        generateProblem();
    }
}

// 3. Generador de ejercicios aleatorios (ax + b = c)
function generateProblem() {
    document.getElementById('user-answer').value = '';
    const feedback = document.getElementById('feedback');
    feedback.innerText = '';
    feedback.className = 'feedback';

    currentAnswer = Math.floor(Math.random() * 10) + 1; 
    let a = Math.floor(Math.random() * 5) + 2; 
    let b = Math.floor(Math.random() * 10) + 1; 
    let c = (a * currentAnswer) + b; 

    // Renderiza el problema bonito usando KaTeX
    const problemText = `${a}x + ${b} = ${c}`;
    const displayEl = document.getElementById('problem-display');
    if (typeof katex !== 'undefined') {
        katex.render(problemText, displayEl);
    } else {
        displayEl.innerText = problemText;
    }
}

// 4. Validación de la respuesta
function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('user-answer').value, 10);
    const feedback = document.getElementById('feedback');

    if (isNaN(userAnswer)) {
        feedback.innerText = "Por favor, introduce un número.";
        feedback.className = "feedback incorrect";
        return;
    }

    if (userAnswer === currentAnswer) {
        feedback.innerText = "¡Excelente! Respuesta correcta. 🎉";
        feedback.className = "feedback correct";
    } else {
        feedback.innerText = "Respuesta incorrecta. ¡Inténtalo de nuevo! 💡";
        feedback.className = "feedback incorrect";
    }
}

// 5. TRUCO MAESTRO: Activar KaTeX para transformar los códigos en fórmulas reales
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (typeof katex !== 'undefined') {
            katex.render("(a + b)^2 = a^2 + 2ab + b^2", document.getElementById('formula1'));
            katex.render("a^2 - b^2 = (a - b)(a + b)", document.getElementById('formula2'));
            katex.render("x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", document.getElementById('formula3'));
        }
    }, 200); // Pequeña espera para asegurar que la librería cargó de internet
});