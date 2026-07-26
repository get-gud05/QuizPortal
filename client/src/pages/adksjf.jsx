import { useState, useEffect } from "react";
import socket from "../socket/socket";

function JoinQuiz() {

    const [answered, setAnswered] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [name, setName] = useState("");
    const [participant, setParticipant] = useState(null);
    const [timeLeft, setTimeLeft] = useState(null);
    const [score, setScore] = useState(0);
    const [finalLeaderboard, setFinalLeaderboard] = useState(null);
    const [waitingForNext, setWaitingForNext] = useState(false);

    useEffect(() => {

        socket.on("joined", (data) => {
            setParticipant(data);
        });

        socket.on("question", (question) => {
            setAnswered(false);
            setCurrentQuestion(question);
            setWaitingForNext(false);
        });

        socket.on("timerUpdate", (time) => {
            setTimeLeft(time);
        });

        socket.on("scoreUpdate", (data) => {
            setScore(data.score);
            setCurrentQuestion(null);
            setWaitingForNext(true);
        });

        socket.on("finalLeaderboard", (leaderboard) => {
            setCurrentQuestion(null);
            setTimeLeft(null);
            setFinalLeaderboard(leaderboard);
        });

        return () => {
            socket.off("joined");
            socket.off("question");
            socket.off("timerUpdate");
            socket.off("scoreUpdate");
            socket.off("finalLeaderboard");
        };

    }, []);

    const join = () => {
        socket.emit("joinQuiz", name);
    };

    function submitAnswer(index) {

        if (answered) return;

        socket.emit("submitAnswer", index);

        setAnswered(true);

    }

    if (finalLeaderboard) {
        return (
            <div>
                <h1>🏆 Final Leaderboard</h1>

                {finalLeaderboard.map((player, index) => (
                    <div key={player.code} className="border rounded p-3 my-2">
                        <h3>
                            #{index + 1} - {player.name}
                        </h3>

                        <p>Score: {player.score}</p>

                        <p>Code: {player.code}</p>
                    </div>
                ))}
            </div>
        );
    }

    if (waitingForNext) {
        return (
            <div className="text-center">

                <h2 className="text-2xl font-bold">
                    Score: {score}
                </h2>

                <h3 className="mt-6 text-xl">
                    ✓ Answer Recorded
                </h3>

                <p className="mt-2">
                    Next question is starting...
                </p>

            </div>
        );
    }

    
    if (currentQuestion) {
        return (
            <div>

                <div className="flex justify-between items-center mb-4">
                    <h2>Score: {score}</h2>

                    {timeLeft !== null && (
                        <h2>Time Left: {timeLeft}s</h2>
                    )}
                </div>

                <h2>{currentQuestion.question}</h2>

                {
                    currentQuestion.options.map((option, index) => (
                        <button
                        key={index}
                        onClick={() => submitAnswer(index)}
                        disabled={answered}
                        className="block w-full border rounded p-3 my-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {option}
                        </button>
                    ))
                }

                {answered && (
                    <p className="mt-4 text-green-600 font-semibold">
                        ✓ Answer submitted. Waiting for the timer to finish...
                    </p>
                )}
                
            </div>
        );
    }

    return (
        <div>

            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Name"
            />

            <button onClick={join}>
                Join
            </button>

            {participant && (
                <div>
                    <h2>Welcome {participant.name}</h2>

                    <h3>
                        Your Code: {participant.code}
                    </h3>
                </div>
            )}

        </div>
    );
}

export default JoinQuiz;