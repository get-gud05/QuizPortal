const prisma = require("../prisma/client");
const QUIZ_CONFIG = require("../config/quizConfig");

const { v4: uuidv4 } = require("uuid");

const quizState = {
    participants: [],

    questions: [],

    scores: {},

    currentQuestionIndex: 0,

    answeredParticipants: new Map(),

    questionStartTime: null,

    timer: null,

    started: false
};

async function loadQuestions() {
    const dbQuestions = await prisma.question.findMany({
        orderBy: {
            order: "asc"
        }
    });

    if (dbQuestions.length === 0) {
        throw new Error("No questions found");
    }

    quizState.questions = dbQuestions.map(q => ({
        question: q.question,
        options: [
            q.option1,
            q.option2,
            q.option3,
            q.option4
        ],
        answer: q.correctAnswer - 1
    }));
}

function joinParticipant(socketId, name) {
    const participant = {
        id: socketId,
        name,
        code: uuidv4().substring(0, 6).toUpperCase()
    };

    quizState.participants.push(participant);
    quizState.scores[socketId] = 0;

    return participant;
}

function removeParticipant(socketId) {
    quizState.participants =
        quizState.participants.filter(
            p => p.id !== socketId
        );

    delete quizState.scores[socketId];

    quizState.answeredParticipants.delete(socketId);
}

function getParticipants() {
    return quizState.participants;
}

function getCurrentQuestion() {
    return quizState.questions[quizState.currentQuestionIndex];
}

function getScores() {
    return quizState.scores;
}

function setQuestionStartTime() {
    quizState.questionStartTime = Date.now();
}

function getQuestionStartTime() {
    return quizState.questionStartTime;
}

function calculatePoints(answeredAt) {
    const timeTaken =
        (answeredAt - quizState.questionStartTime) / 1000;

    const remainingTime = Math.max(
        0,
        QUIZ_CONFIG.QUESTION_TIME - timeTaken
    );

    const ratio =
        remainingTime / QUIZ_CONFIG.QUESTION_TIME;

    return Math.round(
        QUIZ_CONFIG.MIN_POINTS +
        ratio *
        (QUIZ_CONFIG.MAX_POINTS - QUIZ_CONFIG.MIN_POINTS)
    );
}

function clearAnswers() {
    quizState.answeredParticipants.clear();
}

function startQuestion() {
    quizState.answeredParticipants.clear();

    setQuestionStartTime();

    const { question, options } = getCurrentQuestion();
    return { question, options };
}

function endQuestion() {
    const question = getCurrentQuestion();

    for (const [socketId, answer] of quizState.answeredParticipants) {

        if (answer.selectedIndex === question.answer) {

            const points = calculatePoints(answer.answeredAt);

            quizState.scores[socketId] += points;
        }
    }
}

function hasNextQuestion() {
    return quizState.currentQuestionIndex < quizState.questions.length - 1;
}

function nextQuestion() {
    if (!hasNextQuestion()) {
        return null;
    }

    quizState.currentQuestionIndex++;

    return startQuestion();
}

function getFinalLeaderboard() {
    return quizState.participants
        .map(participant => ({
            name: participant.name,
            code: participant.code,
            score: quizState.scores[participant.id]
        }))
        .sort((a, b) => b.score - a.score);
}

function submitAnswer(socketId, selectedIndex) {
    if (quizState.answeredParticipants.has(socketId)) {
        return {
            accepted: false,
            message: "Already answered"
        };
    }

    quizState.answeredParticipants.set(socketId, {
        selectedIndex,
        answeredAt: Date.now()
    });

    const question = getCurrentQuestion();

    const correct = question.answer === selectedIndex;

    return {
        accepted: true,
        correct
    };
}

function resetQuiz() {
    if (quizState.questions.length === 0) {
        throw new Error("No questions loaded");
    }
    quizState.currentQuestionIndex = 0;
    quizState.answeredParticipants.clear();
    quizState.questionStartTime = null;

    for (const socketId in quizState.scores) {
        quizState.scores[socketId] = 0;
    }
}

module.exports = {
    joinParticipant,
    removeParticipant,
    getParticipants,
    getCurrentQuestion,
    submitAnswer,
    setQuestionStartTime,
    getQuestionStartTime,
    clearAnswers,
    calculatePoints,
    startQuestion,
    endQuestion,
    getScores,
    hasNextQuestion,
    nextQuestion,
    getFinalLeaderboard,
    resetQuiz,
    loadQuestions,
};