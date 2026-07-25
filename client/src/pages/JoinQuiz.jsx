import { useState, useEffect } from "react";
import socket from "../socket/socket";

function JoinQuiz() {
    
    const [started, setStarted] = useState(false);
    const [name, setName] = useState("");
    const [participant, setParticipant] = useState(null);

    useEffect(() => {

        socket.on("joined", (data) => {
            setParticipant(data);
        });

        socket.on("quizStarted", () => {
            setStarted(true);
        });

        return () => {
            socket.off("joined");
            socket.off("quizStarted");
        };

    }, []);

    const join = () => {
        socket.emit("joinQuiz", name);
    };

    if (started) {
        return (
            <div>
                <h1>🎉 Quiz Started!</h1>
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