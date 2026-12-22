const QUIZ_CONFIG = require("../config/quizConfig");

const { v4: uuidv4 } = require("uuid");

const quizManager = require("./quizManager");

function quizSocket(io) {
    let questionInterval = null;
    let nextQuestionTimeout = null;

    function stopTimers() {
        if (questionInterval) {
            clearInterval(questionInterval);
            questionInterval = null;
        }
        if (nextQuestionTimeout) {
            clearTimeout(nextQuestionTimeout);
            nextQuestionTimeout = null;
        }
    }

    function startTimer(io) {
        stopTimers();

        let timeLeft = QUIZ_CONFIG.QUESTION_TIME;
        io.emit("timerUpdate", timeLeft);

        questionInterval = setInterval(() => {
            timeLeft--;
            io.emit("timerUpdate", timeLeft);

            if (timeLeft <= 0) {
                clearInterval(questionInterval);
                questionInterval = null;

                quizManager.endQuestion();

                const scores = quizManager.getScores();

                for (const socketId in scores) {
                    io.to(socketId).emit("scoreUpdate", {
                        score: scores[socketId]
                    });
                }

                io.emit("leaderboardUpdate", quizManager.getFinalLeaderboard());
                console.log("Question Time Over");

                nextQuestionTimeout = setTimeout(() => {
                    nextQuestionTimeout = null;

                    if (quizManager.hasNextQuestion()) {
                        const nextQuestion = quizManager.nextQuestion();
                        io.emit("question", nextQuestion);
                        startTimer(io);
                    } else {
                        const leaderboard = quizManager.getFinalLeaderboard();
                        io.emit("finalLeaderboard", leaderboard);
                    }
                }, QUIZ_CONFIG.LEADERBOARD_TIME * 1000);
            }
        }, 1000);
    }

    io.on("connection", (socket) => {
        console.log("Connected:", socket.id);

        socket.emit("leaderboardUpdate", quizManager.getFinalLeaderboard());

        socket.on("joinQuiz", (name) => {
            const participant = quizManager.joinParticipant(
                socket.id,
                name
            );
            socket.emit("joined", participant);

            io.emit("participantsUpdated", quizManager.getParticipants());
            io.emit("leaderboardUpdate", quizManager.getFinalLeaderboard());
        });
        
        socket.on("startQuiz", async () => {
            try {
                await quizManager.loadQuestions();
                stopTimers();

                quizManager.resetQuiz();
                io.emit("scoreUpdate", { score: 0 });
                io.emit("leaderboardUpdate", quizManager.getFinalLeaderboard());

                const question = quizManager.startQuestion();

                io.emit("question", question);

                startTimer(io);
            } catch (err) {

                console.error(err);

                socket.emit("quizError", {
                    message: err.message
                });
            }
        });

        socket.on("stopQuiz", () => {
            stopTimers();
            io.emit("quizStopped");
        });

        socket.on("submitAnswer", (selectedIndex) => {
            const result = quizManager.submitAnswer(
                socket.id,
                selectedIndex
            );

            if (!result.accepted) {
                console.log(socket.id, "Already answered");
                return;
            }

            socket.emit("answerSubmitted", {
                isFinalQuestion: !quizManager.hasNextQuestion()
            });

            io.emit("leaderboardUpdate", quizManager.getFinalLeaderboard());

            console.log(
                socket.id,
                result.correct ? "Correct" : "Wrong",
                "Score:"
            );
        });

        socket.on("disconnect", () => {
            quizManager.removeParticipant(socket.id);
            if (quizManager.getParticipants().length === 0) {
                stopTimers();
                io.emit("quizStopped");
            }

            io.emit(
                "participantsUpdated",
                quizManager.getParticipants()
            );

            io.emit("leaderboardUpdate", quizManager.getFinalLeaderboard());

            console.log("Disconnected");
        });
    });
}

module.exports = quizSocket;
