document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        { question: "What is my full name? - (Name Surname):", answer: "Sachin Joshi" },
        { question: "Do I enjoy playing Board games? - (yes/no):", answer: "yes" },
        { question: "Have I ever owned a pet? - (yes/no):", answer: "no" },
        { question: "Have I ever dyed my hair in a different color? - (yes/no):", answer: "no" },
        { question: "When is my BirthDay Month? - (Month):", answer: "June" }
    ];

    let currentQuestion = 0;
    let score = 0;

    const questionElement = document.getElementById('question');
    const answerElement = document.getElementById('answer');
    const submitButton = document.getElementById('submit-button');
    const resultElement = document.getElementById('result');
    const scoreElement = document.getElementById('score');

    function showQuestion() {
        if (currentQuestion < questions.length) {
            questionElement.textContent = questions[currentQuestion].question;
            answerElement.value = '';
            resultElement.textContent = '';
        } else {
            questionElement.textContent = '🎉Quiz Completed!';
            answerElement.style.display = 'none';
            submitButton.style.display = 'none';
            resultElement.textContent = `Your Final Score: ${score}/${questions.length}`;
        }
    }

    submitButton.addEventListener('click', () => {
        const userAnswer = answerElement.value.trim();
        if (userAnswer.toUpperCase() === questions[currentQuestion].answer.toUpperCase()) {
            score++;
            resultElement.textContent = 'You are right!';
            resultElement.style.color = '#28a745';
        } else {
            resultElement.textContent = 'You were wrong!';
            resultElement.style.color = '#dc3545';
        }
        scoreElement.textContent = score;
        currentQuestion++;
        setTimeout(showQuestion, 1000);
    });
    
answerElement.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        submitButton.click();
    }
});

    showQuestion();
});
