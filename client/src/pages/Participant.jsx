import socket from "../services/socket";
import { useEffect, useState } from "react";

export default function Participant() {

    const [name, setName] = useState("");
    const [joined, setJoined] = useState(false);

    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);

    const [timeLeft, setTimeLeft] = useState(20);
    const [score, setScore] = useState(0);

    const [leaderboard, setLeaderboard] = useState(null);
    const [waitingStatus, setWaitingStatus] = useState(null);
    const [participantCode, setParticipantCode] = useState("");

    useEffect(() => {
        return () => {
            socket.disconnect();
        };
    }, []);

    function joinQuiz() {

        if (!name.trim()) return;

        socket.connect();

        socket.off("joined");
        socket.off("question");
        socket.off("timerUpdate");
        socket.off("scoreUpdate");
        socket.off("finalLeaderboard");
        socket.off("answerSubmitted");
        socket.off("quizStopped");

        socket.emit("joinQuiz", name);

        socket.on("joined", (participant) => {
            setJoined(true);
            setParticipantCode(participant.code);
        });

        socket.on("question", (question) => {
            setLeaderboard(null);
            setCurrentQuestion(question);
            setSelectedAnswer(null);
            setWaitingStatus(null);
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
            setWaitingStatus(null);
        });

        socket.on("answerSubmitted", ({ isFinalQuestion }) => {
            setWaitingStatus(isFinalQuestion ? "leaderboard" : "next-question");
        });

        socket.on("quizStopped", () => {
            setCurrentQuestion(null);
            setSelectedAnswer(null);
            setWaitingStatus(null);
            setLeaderboard(null);
            setScore(0);
        });
    }

    if (leaderboard) {
        return (
            <main className="screen-shell flex min-h-screen items-center justify-center px-5 py-10">

                <section className="glass-card w-full max-w-2xl rounded-[1.25rem] p-6 sm:p-10">

                    <div className="mb-8 text-center"><div className="mb-4 text-4xl">🏆</div><p className="eyebrow text-[#b8c26e]">Quiz complete</p><h1 className="display-title mt-2 text-4xl text-[#f7f2e9]">Final leaderboard</h1>{participantCode && (<div className="mt-4 inline-block rounded-xl border border-[#596427] bg-[#2d331a] px-4 py-2 text-center"><span className="text-xs uppercase tracking-wider text-[#b8c26e]">Your Code:</span><span className="ml-2 font-mono text-lg font-bold text-[#f7f2e9]">{participantCode}</span>{name && <span className="ml-2 text-sm text-[#aaa79d]">({name})</span>}</div>)}</div>

                    <div className="space-y-3">

                        {leaderboard.map((player, index) => (

                            <div
                                key={player.code}
                                className="soft-panel flex items-center justify-between rounded-xl p-4 transition hover:-translate-y-0.5"
                            >

                                <div>

                                    <span className="mr-3 inline-grid h-8 w-8 place-items-center rounded-lg bg-[#596427] text-sm font-bold text-[#f7f2e9]">
                                        #{index + 1}
                                    </span>

                                    {player.name}

                                    <p className="ml-11 mt-1 text-sm font-medium text-[#aaa79d]">Code: {player.code}</p>

                                </div>

                                <div className="rounded-lg bg-[#3d4425] px-3 py-1.5 font-bold text-[#dce598]">
                                    {player.score} pts
                                </div>

                            </div>
                        ))}
                    </div>
                </section>
            </main>
        );
    }

    if (currentQuestion) {
        return (
            <main className="screen-shell flex min-h-screen items-center justify-center px-5 py-10">

                <section className="glass-card w-full max-w-2xl rounded-[1.25rem] p-6 sm:p-10">

                    <div className="mb-8 flex items-center justify-between">

                        <div className="rounded-xl bg-[#493321] px-4 py-2 text-lg font-bold text-[#f0ae7d]">
                            ⏱ {timeLeft}s
                        </div>

                        <div className="rounded-xl bg-[#3d4425] px-4 py-2 text-lg font-bold text-[#dce598]">
                            ✦ {score} pts
                        </div>

                    </div>

                    <p className="eyebrow mb-2">Choose one answer</p>
                    <p className="mb-5 text-sm font-medium text-[#aaa79d]">Your player code: <span className="rounded-md bg-[#303724] px-2 py-1 font-bold tracking-wider text-[#dce598]">{participantCode}</span></p>
                    <h2 className="display-title mb-8 text-3xl leading-snug text-[#f7f2e9] sm:text-4xl">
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
                                    setWaitingStatus("next-question");

                                }}
                                disabled={selectedAnswer !== null}
                                className="soft-panel group flex w-full items-center gap-4 rounded-xl p-4 text-left font-medium text-[#e4e1d9] transition hover:border-[#d5795c]/60 hover:bg-[#4b2d23]/50 disabled:opacity-50"
                            >
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#343329] text-sm font-bold text-[#aaa79d] transition group-hover:bg-[#b95137] group-hover:text-white">{String.fromCharCode(65 + index)}</span>{option}
                            </button>
                        ))}
                    </div>
                </section>
            </main>
        );
    }

    if (waitingStatus) {
        const isFinalQuestion = waitingStatus === "leaderboard";

        return (
            <main className="screen-shell flex min-h-screen items-center justify-center px-5 py-10">
                <section className="glass-card w-full max-w-xl rounded-[1.25rem] p-10 text-center">
                    <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-indigo-50 text-3xl">
                        {isFinalQuestion ? "🏆" : "✓"}
                    </div>
                    <p className="eyebrow">Answer recorded</p>
                    <h1 className="display-title mt-2 text-4xl text-[#f7f2e9]">
                        {isFinalQuestion ? "Waiting for leaderboard" : "Waiting for next question"}
                    </h1>
                    <p className="muted-copy mt-4">
                        {isFinalQuestion
                            ? "The final scores are being prepared."
                            : "The next question will appear when the timer ends."}
                    </p>
                    <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#3d4425] px-4 py-2 font-semibold text-[#dce598]">
                        ✦ {score} pts
                    </div>
                    <p className="mt-4 text-sm font-medium text-[#aaa79d]">Player code: <span className="font-bold tracking-wider text-[#dce598]">{participantCode}</span></p>
                </section>
            </main>
        );
    }

    if (joined) {
        return (
            <main className="screen-shell flex min-h-screen items-center justify-center px-5 py-10">
                <section className="glass-card w-full max-w-xl rounded-[1.25rem] p-10 text-center">
                    <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-[#3d4425] text-3xl">⌛</div><p className="eyebrow">You’re in</p><h1 className="display-title mt-2 text-4xl text-[#f7f2e9]">Waiting for the host</h1>

                    <p className="muted-copy mt-4">
                        Current score: <strong className="text-[#dce598]">{score} pts</strong>
                    </p>

                    <p className="mt-3 text-sm font-medium text-[#aaa79d]">Your player code: <span className="rounded-md bg-[#303724] px-2 py-1 font-bold tracking-wider text-[#dce598]">{participantCode}</span></p>

                </section>
            </main>
        );
    }

    return (
        <main className="screen-shell flex min-h-screen items-center justify-center px-5 py-10">
            <section className="glass-card w-full max-w-md rounded-[1.25rem] p-8 sm:p-10">
                <div className="mb-8"><div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#4d2d23] text-2xl text-[#f0ae7d]">◉</div><p className="eyebrow">Player access</p><h1 className="display-title mt-2 text-4xl text-[#f7f2e9]">Join the quiz</h1><p className="muted-copy mt-3">Enter your name to take your seat.</p></div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        joinQuiz();
                    }}
                >
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="field-dark mb-4 w-full rounded-xl px-4 py-3 transition"
                    />

                    <button
                        type="submit"
                        className="coral-button w-full rounded-xl py-3 font-semibold transition active:scale-[.99]"
                    >
                        Join Quiz
                    </button>
                </form>
            </section>
        </main>
    );

}
