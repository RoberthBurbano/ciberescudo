// This file contains JavaScript code that adds interactivity to the online safety learning section for children.

document.addEventListener('DOMContentLoaded', () => {
    const quizButton = document.getElementById('start-quiz');
    const feedbackElement = document.getElementById('feedback');

    if (quizButton) {
        quizButton.addEventListener('click', startQuiz);
    }

    function startQuiz() {
        feedbackElement.innerHTML = "¡Comencemos el cuestionario sobre seguridad en línea!";
        // Additional quiz logic can be implemented here
    }

    // Function to display tips for avoiding unwanted websites
    function displayTips() {
        const tips = [
            "Siempre verifica la URL del sitio web.",
            "No hagas clic en enlaces sospechosos.",
            "Usa herramientas de filtrado de contenido.",
            "Habla con un adulto si encuentras algo extraño."
        ];
        const tipsContainer = document.getElementById('tips-container');
        tips.forEach(tip => {
            const tipElement = document.createElement('li');
            tipElement.textContent = tip;
            tipsContainer.appendChild(tipElement);
        });
    }

    displayTips();
});