import { useState } from "react";
import socket from "../services/socket";

export default function Participant() {

    const [name, setName] = useState("");
    const [joined, setJoined] = useState(false);

    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);

    const [timeLeft, setTimeLeft] = useState(20);
    const [score, setScore] = useState(0);

    const [leaderboard, setLeaderboard] = useState(null);

    function joinQuiz() {

        if (!name.trim()) return;

        socket.connect();

        socket.off("joined");
        socket.off("question");
        socket.off("timerUpdate");
        socket.off("scoreUpdate");
        socket.off("finalLeaderboard");

        socket.emit("joinQuiz", name);

        socket.on("joined", () => {
            setJoined(true);
        });

        socket.on("question", (question) => {
            setCurrentQuestion(question);
            setSelectedAnswer(null);
        });

        socket.on("timerUpdate", (time) => {
            setTimeLeft(time);
        });

        socket.on("scoreUpdate", (data) => {
            setScore(data.score);
        });

        socket.on("finalLeaderboard", (data) => {
            setLeaderboard(data);
            setCurrentQuestion(null);
        });

    }

    if (leaderboard) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <div className="bg-white rounded-xl shadow p-8 w-[700px]">

                    <h1 className="text-4xl font-bold text-center mb-8">
                        Final Leaderboard
                    </h1>

                    <div className="space-y-3">

                        {leaderboard.map((player, index) => (

                            <div
                                key={player.code}
                                className="flex justify-between items-center border rounded-lg p-4"
                            >

                                <div>

                                    <span className="font-bold mr-3">
                                        #{index + 1}
                                    </span>

                                    {player.name}

                                </div>

                                <div className="font-bold">
                                    {player.score} pts
                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        );

    }

    if (currentQuestion) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <div className="bg-white p-8 rounded-xl shadow w-[700px]">

                    <div className="flex justify-between items-center mb-8">

                        <div className="text-xl font-bold">
                            ⏱ {timeLeft}s
                        </div>

                        <div className="text-xl font-bold">
                            ⭐ {score} pts
                        </div>

                    </div>

                    <h2 className="text-2xl font-bold mb-8">
                        {currentQuestion.question}
                    </h2>

                    <div className="space-y-4">

                        {currentQuestion.options.map((option, index) => (

                            <button
                                key={index}
                                onClick={() => {

                                    setSelectedAnswer(index);

                                    socket.emit("submitAnswer", index);

                                    setCurrentQuestion(null);

                                }}
                                disabled={selectedAnswer !== null}
                                className="w-full border rounded-lg p-4 text-left hover:bg-gray-100 disabled:bg-gray-200"
                            >
                                {option}
                            </button>

                        ))}

                    </div>

                </div>

            </div>

        );

    }

    if (joined) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <div className="text-center">

                    <h1 className="text-4xl font-bold">
                        Waiting for host to start...
                    </h1>

                    <p className="text-gray-500 mt-4">
                        Current Score: {score}
                    </p>

                </div>

            </div>

        );

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded-xl shadow w-96">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Join Quiz
                </h1>

                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full border p-3 rounded mb-4"
                />

                <button
                    onClick={joinQuiz}
                    className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
                >
                    Join
                </button>

            </div>

        </div>

    );

}