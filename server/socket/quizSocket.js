const QUIZ_CONFIG = require("../config/quizConfig");

const { v4: uuidv4 } = require("uuid");

const quizManager = require("./quizManager");

function quizSocket(io) {
    
    function startTimer(io) {

        let timeLeft = QUIZ_CONFIG.QUESTION_TIME;

        io.emit("timerUpdate", timeLeft);

        const interval = setInterval(() => {

            timeLeft--;

            io.emit("timerUpdate", timeLeft);

            if (timeLeft <= 0) {

                clearInterval(interval);

                quizManager.endQuestion();

                const scores = quizManager.getScores();

                for (const socketId in scores) {
                    io.to(socketId).emit("scoreUpdate", {
                        score: scores[socketId]
                    });
                }

                console.log("Question Time Over");

                setTimeout(() => {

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

        socket.on("joinQuiz", (name) => {

            const participant = quizManager.joinParticipant(
                socket.id,
                name
            );
            socket.emit("joined", participant);

            io.emit("participantsUpdated", quizManager.getParticipants());

        });

        socket.on("startQuiz", async () => {

            try {

                await quizManager.loadQuestions();

                quizManager.resetQuiz();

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

            console.log(
                socket.id,
                result.correct ? "Correct" : "Wrong",
                "Score:"
            );

        });

        socket.on("disconnect", () => {

            quizManager.removeParticipant(socket.id);

            io.emit(
                "participantsUpdated",
                quizManager.getParticipants()
            );

            console.log("Disconnected");

        });

    });


}

module.exports = quizSocket;
