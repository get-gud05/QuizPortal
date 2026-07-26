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
    const [waitingStatus, setWaitingStatus] = useState(null);

    function joinQuiz() {

        if (!name.trim()) return;

        socket.connect();

        socket.off("joined");
        socket.off("question");
        socket.off("timerUpdate");
        socket.off("scoreUpdate");
        socket.off("finalLeaderboard");
        socket.off("answerSubmitted");

        socket.emit("joinQuiz", name);

        socket.on("joined", () => {
            setJoined(true);
        });

        socket.on("question", (question) => {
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

    }

    if (leaderboard) {

        return (

            <main className="flex min-h-screen items-center justify-center px-5 py-10">

                <section className="w-full max-w-2xl rounded-[2rem] border border-white bg-white/90 p-6 shadow-2xl shadow-indigo-950/10 backdrop-blur sm:p-10">

                    <div className="mb-8 text-center"><div className="mb-3 text-4xl">🏆</div><p className="text-sm font-bold uppercase tracking-[.18em] text-violet-600">Quiz complete</p><h1 className="mt-2 text-4xl font-bold text-slate-900">Final leaderboard</h1></div>

                    <div className="space-y-3">

                        {leaderboard.map((player, index) => (

                            <div
                                key={player.code}
                                className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:bg-indigo-50"
                            >

                                <div>

                                    <span className="mr-3 inline-grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                                        #{index + 1}
                                    </span>

                                    {player.name}

                                </div>

                                <div className="rounded-lg bg-white px-3 py-1.5 font-bold text-indigo-700 shadow-sm">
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

            <main className="flex min-h-screen items-center justify-center px-5 py-10">

                <section className="w-full max-w-2xl rounded-[2rem] border border-white bg-white/90 p-6 shadow-2xl shadow-indigo-950/10 backdrop-blur sm:p-10">

                    <div className="mb-8 flex items-center justify-between">

                        <div className="rounded-xl bg-amber-50 px-4 py-2 text-lg font-bold text-amber-700">
                            ⏱ {timeLeft}s
                        </div>

                        <div className="rounded-xl bg-violet-50 px-4 py-2 text-lg font-bold text-violet-700">
                            ✦ {score} pts
                        </div>

                    </div>

                    <p className="mb-2 text-sm font-bold uppercase tracking-[.18em] text-violet-600">Choose one answer</p>
                    <h2 className="mb-8 text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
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
                                className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-md disabled:bg-slate-100"
                            >
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-sm font-bold text-slate-500 transition group-hover:bg-indigo-600 group-hover:text-white">{String.fromCharCode(65 + index)}</span>{option}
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
            <main className="flex min-h-screen items-center justify-center px-5 py-10">
                <section className="w-full max-w-xl rounded-[2rem] border border-white bg-white/90 p-10 text-center shadow-2xl shadow-indigo-950/10 backdrop-blur">
                    <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-indigo-50 text-3xl">
                        {isFinalQuestion ? "🏆" : "✓"}
                    </div>
                    <p className="text-sm font-bold uppercase tracking-[.18em] text-violet-600">Answer recorded</p>
                    <h1 className="mt-2 text-3xl font-bold text-slate-900">
                        {isFinalQuestion ? "Waiting for leaderboard" : "Waiting for next question"}
                    </h1>
                    <p className="mt-4 text-slate-500">
                        {isFinalQuestion
                            ? "The final scores are being prepared."
                            : "The next question will appear when the timer ends."}
                    </p>
                    <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 font-semibold text-violet-700">
                        ✦ {score} pts
                    </div>
                </section>
            </main>
        );

    }

    if (joined) {

        return (

            <main className="flex min-h-screen items-center justify-center px-5 py-10">

                <section className="w-full max-w-xl rounded-[2rem] border border-white bg-white/90 p-10 text-center shadow-2xl shadow-indigo-950/10 backdrop-blur">

                    <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-indigo-50 text-3xl">⌛</div><p className="text-sm font-bold uppercase tracking-[.18em] text-violet-600">You’re in</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Waiting for the host</h1>

                    <p className="mt-4 text-slate-500">
                        Current score: <strong className="text-indigo-700">{score} pts</strong>
                    </p>

                </section>

            </main>

        );

    }

    return (

        <main className="flex min-h-screen items-center justify-center px-5 py-10">

            <section className="w-full max-w-md rounded-[2rem] border border-white bg-white/90 p-8 shadow-2xl shadow-indigo-950/10 backdrop-blur sm:p-10">

                <div className="mb-8 text-center"><div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-2xl text-white shadow-lg shadow-indigo-200">◉</div><p className="text-sm font-bold uppercase tracking-[.18em] text-violet-600">Player access</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Join the quiz</h1><p className="mt-2 text-slate-500">Enter your name to take your seat.</p></div>

                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mb-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />

                <button
                    onClick={joinQuiz}
                    className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:brightness-110 active:scale-[.99]"
                >
                    Join
                </button>

            </section>

        </main>

    );

}
