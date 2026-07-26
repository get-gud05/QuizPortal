import { useState, useEffect } from "react";
import socket from "../socket/socket";

function JoinQuiz() {
    
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [name, setName] = useState("");
    const [participant, setParticipant] = useState(null);
    const [timeLeft, setTimeLeft] = useState(null);
    const [score, setScore] = useState(0);

    useEffect(() => {

        socket.on("joined", (data) => {
            setParticipant(data);
        });

        socket.on("question", (question) => {
            setCurrentQuestion(question);
        });

        socket.on("timerUpdate", (time) => {
            setTimeLeft(time);
        });

        socket.on("scoreUpdate", (data) => {
            setScore(data.score);
        });

        return () => {
            socket.off("joined");
            socket.off("question");
            socket.off("timerUpdate");
            socket.off("scoreUpdate");
        };

    }, []);

    const join = () => {
        socket.emit("joinQuiz", name);
    };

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
                            onClick={() => socket.emit("submitAnswer", index)}
                            className="block w-full border rounded p-3 my-2 hover:bg-gray-100"
                        >
                            {option}
                        </button>
                    ))
                }

                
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