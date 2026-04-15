const questions = [
    {
        block: 'Introducción',
        question: '¿Cuál describe mejor la naturaleza del Derecho Disciplinario frente al orden social sancionatorio?',
        options: {
            A: 'El Derecho Disciplinario sanciona conductas sociales, mientras el orden social regula funciones públicas.',
            B: 'El Derecho Disciplinario protege el deber funcional interno en servidores y el orden social protege intereses generales.',
            C: 'Ambos son lo mismo; sólo cambia el nombre según la autoridad.',
            D: 'El orden social es exclusivo para casos penales y el disciplinario para casos civiles.'
        },
        correct: 'B',
        explanation: 'El derecho disciplinario es un orden interno que protege el deber funcional y la función pública; el orden social sancionatorio se orienta a proteger intereses generales y el bien común.'
    },
    {
        block: 'Bloque de Faltas',
        question: '¿Quiénes pueden ser sujetos disciplinables según el Código General Disciplinario?',
        options: {
            A: 'Solo los servidores públicos de carrera.',
            B: 'Servidores públicos, particulares con funciones públicas e indígenas que administren recursos públicos.',
            C: 'Solo funcionarios elegidos por voto popular.',
            D: 'Cualquier ciudadano que realice una queja disciplinaria.'
        },
        correct: 'B',
        explanation: 'El CGD incluye como sujetos disciplinables a servidores públicos, particulares con funciones públicas y autoridades indígenas cuando administran recursos públicos o ejercen funciones públicas.'
    },
    {
        block: 'Bloque de Faltas',
        question: 'Según el Art. 26 CGD, ¿qué elemento es esencial para definir una falta disciplinaria?',
        options: {
            A: 'Un daño patrimonial privado sin relación con la función.',
            B: 'El incumplimiento de deberes, la extralimitación de funciones o la violación del régimen de inhabilidades.',
            C: 'La falta de ortografía en documentos oficiales.',
            D: 'La simpatía o antipatía hacia el servidor investigado.'
        },
        correct: 'B',
        explanation: 'El artículo 26 define falta disciplinaria como incumplimiento de deberes, extralimitación de funciones, o violación del régimen de inhabilidades, incompatible con el ejercicio del cargo.'
    },
    {
        block: 'Bloque de Faltas',
        question: '¿Qué significa la ilicitud sustancial en Derecho Disciplinario?',
        options: {
            A: 'Solo la comisión de un delito penal.',
            B: 'Una afectación del deber funcional sin justificación válida.',
            C: 'Un incumplimiento accidental sin consecuencia administrativa.',
            D: 'Una conducta adecuada dentro de los límites institucionales.'
        },
        correct: 'B',
        explanation: 'La ilicitud sustancial implica que la conducta afecta el deber funcional del servidor sin justificación, lo que da origen a la responsabilidad disciplinaria.'
    },
    {
        block: 'Bloque de Faltas',
        question: 'Conforme al Art. 47 CGD, ¿cómo se clasifica una falta cometida con dolo grave contra el servicio público?',
        options: {
            A: 'Falta leve.',
            B: 'Falta grave.',
            C: 'Falta gravísima.',
            D: 'No es falta disciplanaria si no hay daño económico.'
        },
        correct: 'C',
        explanation: 'El Art. 47 clasifica las faltas en gravísimas, graves y leves; una conducta dolosa contra el servicio público suele ser una falta gravísima.'
    },
    {
        block: 'Bloque de Procedimiento',
        question: '¿Cuál es la diferencia disciplinaria entre dolo y culpa?',
        options: {
            A: 'El dolo es intención de cometer la falta; la culpa es omisión de cuidado sin querer el resultado.',
            B: 'La culpa siempre es más grave que el dolo.',
            C: 'El dolo se aplica solo en delitos; la culpa solo en faltas leves.',
            D: 'No existe diferencia en el CGD.'
        },
        correct: 'A',
        explanation: 'En materia disciplinaria, el dolo implica intención o consciencia en la conducta; la culpa es falta de cuidado o previsión sin intención de causar el hecho.'
    },
    {
        block: 'Bloque de Sanciones',
        question: 'Para faltas gravísimas dolosas, ¿qué sanción contempla el régimen disciplinario?',
        options: {
            A: 'Amonestación y multa administrativa.',
            B: 'Destitución e inhabilidad general.',
            C: 'Suspensión menor sin inhabilidad.',
            D: 'Advertencia escrita y capacitación obligatoria.'
        },
        correct: 'B',
        explanation: 'Las faltas gravísimas dolosas pueden sancionarse con destitución e inhabilidad general, conforme al régimen de sanciones del CGD.'
    },
    {
        block: 'Bloque de Sanciones',
        question: '¿Qué sanción es típica para una falta grave en el CGD?',
        options: {
            A: 'Suspensión e inhabilidad especial.',
            B: 'Destitución inmediata sin más trámite.',
            C: 'Pena de prisión sin suspensión.',
            D: 'Ninguna sanción disciplinaria.'
        },
        correct: 'A',
        explanation: 'El régimen de sanciones establece que las faltas graves pueden llevar a suspensión e inhabilidad especial, especialmente en faltas sin dolo grave.'
    },
    {
        block: 'Bloque de Procedimiento',
        question: '¿Cuál es la etapa inicial del proceso disciplinario según la estructura del CGD?',
        options: {
            A: 'Investigación disciplinaria.',
            B: 'Juzgamiento.',
            C: 'Indagación previa.',
            D: 'Ejecutoria de la sanción.'
        },
        correct: 'C',
        explanation: 'La indagación previa es la fase inicial que permite recolectar pruebas básicas antes de iniciar una investigación disciplinaria formal.'
    },
    {
        block: 'Bloque de Procedimiento',
        question: 'En el juego del CGD, ¿quién ejerce la titularidad de la acción disciplinaria en la mayoría de los casos?',
        options: {
            A: 'La Procuraduría General de la Nación.',
            B: 'La Fiscalía General de la Nación.',
            C: 'El Congreso de la República.',
            D: 'La Superintendencia de Vigilancia.'
        },
        correct: 'A',
        explanation: 'La Procuraduría es generalmente titular de la acción disciplinaria en casos relacionados con servidores públicos y el deber funcional.'
    }
];

const stageLabel = document.getElementById('stageLabel');
const progressLabel = document.getElementById('progressLabel');
const questionText = document.getElementById('questionText');
const optionA = document.getElementById('optionA');
const optionB = document.getElementById('optionB');
const optionC = document.getElementById('optionC');
const optionD = document.getElementById('optionD');
const feedbackPanel = document.getElementById('feedbackPanel');
const answerResult = document.getElementById('answerResult');
const feedbackText = document.getElementById('feedbackText');
const nextButton = document.getElementById('nextButton');
const answerButtons = document.querySelectorAll('.answer-btn');

let currentIndex = 0;
let score = 0;
let finalMode = false;

const finalInfo = {
    A: {
        title: 'Reiniciar el simulador',
        text: 'Pulsa aquí para volver a comenzar el juego y repasar todos los bloques de Derecho Disciplinario del CGD.'
    },
    B: {
        title: 'Repasa la Ley 1952/2019 y Ley 2094/2021',
        text: 'Este bloque recuerda las normas esenciales del Código General Disciplinario y su aplicación en faltas, sujetos disciplinables y sanciones.'
    },
    C: {
        title: 'Consulta el CGD sobre faltas y sanciones',
        text: 'Revisa el Código General Disciplinario para encontrar la clasificación de faltas y las sanciones asociadas a faltas gravísimas, graves y leves.'
    },
    D: {
        title: 'Estudia el proceso disciplinario',
        text: 'La estructura del proceso incluye indagación previa, investigación disciplinaria y juzgamiento, con la Procuraduría como titular de la acción disciplinaria.'
    }
};

function loadQuestion(index) {
    finalMode = false;
    const current = questions[index];
    stageLabel.textContent = current.block;
    progressLabel.textContent = `Pregunta ${index + 1} de ${questions.length}`;
    questionText.textContent = current.question;
    optionA.textContent = current.options.A;
    optionB.textContent = current.options.B;
    optionC.textContent = current.options.C;
    optionD.textContent = current.options.D;
    feedbackPanel.classList.add('hidden');
    answerButtons.forEach(button => {
        button.disabled = false;
        button.classList.remove('final-option');
    });
    nextButton.textContent = 'Siguiente pregunta';
}

function showFeedback(isCorrect, explanation) {
    answerResult.textContent = isCorrect ? 'Correcto' : 'Respuesta incorrecta';
    answerResult.style.color = isCorrect ? '#a7d94d' : '#ff7a7a';
    feedbackText.textContent = explanation;
    feedbackPanel.classList.remove('hidden');
}

function enterFinalState() {
    finalMode = true;
    stageLabel.textContent = 'Finalizado';
    progressLabel.textContent = `Puntaje: ${score} / ${questions.length}`;
    questionText.textContent = 'Has completado el simulador disciplinario. Elige una opción para ver más información o reiniciar.';
    optionA.textContent = 'Gracias por jugar.';
    optionB.textContent = 'Repasa la Ley 1952/2019 y la Ley 2094/2021.';
    optionC.textContent = 'Consulta el CGD sobre faltas y sanciones.';
    optionD.textContent = 'Estudia la estructura del proceso disciplinario.';
    feedbackPanel.classList.add('hidden');
    answerButtons.forEach(button => {
        button.disabled = false;
        button.classList.add('final-option');
    });
}

function handleFinalOption(answer) {
    if (answer === 'A') {
        resetGame();
        return;
    }
    const info = finalInfo[answer];
    stageLabel.textContent = 'Resumen';
    progressLabel.textContent = `Opción ${answer}`;
    questionText.textContent = info.title;
    showFeedback(true, info.text);
}

function resetGame() {
    currentIndex = 0;
    score = 0;
    loadQuestion(currentIndex);
}

answerButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selected = button.dataset.answer;
        if (finalMode) {
            handleFinalOption(selected);
            return;
        }

        const current = questions[currentIndex];
        const isCorrect = selected === current.correct;
        if (isCorrect) score += 1;
        answerButtons.forEach(btn => btn.disabled = true);
        showFeedback(isCorrect, `Respuesta ${current.correct}. ${current.explanation}`);
    });
});

nextButton.addEventListener('click', () => {
    if (finalMode) {
        resetGame();
        return;
    }

    currentIndex += 1;
    if (currentIndex < questions.length) {
        loadQuestion(currentIndex);
    } else {
        enterFinalState();
    }
});

loadQuestion(currentIndex);
