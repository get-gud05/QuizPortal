import { useEffect, useState } from "react";
import api from "../services/api";
import QuestionTable from "../components/QuestionTable";
import Modal from "../components/Modal";
import QuestionForm from "../components/QuestionForm";
import socket from "../services/socket";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [participants, setParticipants] = useState([]);
    const [leaderboard, setLeaderboard] = useState([]);
    const [editingQuestion, setEditingQuestion] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [quizActive, setQuizActive] = useState(false);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(null);
    const [quizError, setQuizError] = useState("");

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        socket.connect();

        socket.on("participantsUpdated", (data) => {
            setParticipants(data);
        });

        socket.on("leaderboardUpdate", (data) => {
            setLeaderboard(data);
        });

        socket.on("question", () => {
            setQuizActive(true);
            setQuestionIndex((prev) => prev + 1);
        });

        socket.on("timerUpdate", (time) => {
            setTimeLeft(time);
        });

        socket.on("finalLeaderboard", () => {
            setQuizActive(false);
            setTimeLeft(null);
            setQuestionIndex(0);
        });

        socket.on("quizStopped", () => {
            setQuizActive(false);
            setTimeLeft(null);
            setQuestionIndex(0);
        });

        socket.on("quizError", ({ message }) => {
            setQuizError(message || "Unable to start quiz.");
        });

        return () => {
            socket.off("participantsUpdated");
            socket.off("leaderboardUpdate");
            socket.off("question");
            socket.off("timerUpdate");
            socket.off("finalLeaderboard");
            socket.off("quizStopped");
            socket.off("quizError");

            socket.disconnect();
        };
    }, []);

    function logout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    function startQuiz() {
        setQuestionIndex(0);
        setQuizError("");
        socket.emit("startQuiz");
    }

    function stopQuiz() {
        socket.emit("stopQuiz");
    }

    async function loadData() {
        try {
            const quizRes = await api.get("/quiz");
            const questionRes = await api.get("/questions");
            setQuiz(quizRes.data);
            setQuestions(questionRes.data);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
            }
            console.error(err);
        }
    }

    async function saveQuestion(data) {
        try {
            if (editingQuestion) {

                await api.put(`/questions/${editingQuestion.id}`, data);

            } else {

                await api.post("/questions", data);

            }

            await loadData();

            setShowModal(false);
            setEditingQuestion(null);

        } catch (err) {

            console.error(err);
        }
    }

    async function confirmDelete() {
        if (!deletingId) return;

        try {
            await api.delete(`/questions/${deletingId}`);
            await loadData();
            setDeletingId(null);
        } catch (err) {
            console.error(err);
        }
    }

    if (!quiz) {
        return (
            <div className="screen-shell grid min-h-screen place-items-center"><div className="glass-card rounded-xl px-6 py-4 font-semibold text-[#e4e1d9]">Loading your quiz…</div></div>
        );
    }

    return (
        <main className="screen-shell min-h-screen px-5 py-8 sm:px-8 sm:py-12">
            <div className="mx-auto max-w-6xl">
                
                <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div><p className="eyebrow">Host console</p><h1 className="display-title mt-1 text-5xl text-[#f7f2e9]">Quiz dashboard</h1><p className="muted-copy mt-2">Create questions, manage players, and launch when ready.</p></div>

                    <button
                        onClick={logout}
                        className="rounded-xl border border-[#b95137]/40 bg-[#351d17] px-4 py-2.5 font-semibold text-[#f0ae7d] transition hover:bg-[#4d2d23]"
                    >
                        Logout
                    </button>
                </header>
                
                {quizError && (
                    <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-[#b95137]/40 bg-[#3d2417]/60 px-4 py-3 text-sm text-[#f0ae7d]">
                        <span>{quizError}</span>
                        <button
                            type="button"
                            onClick={() => setQuizError("")}
                            className="font-semibold text-[#f7f2e9] hover:opacity-80"
                        >
                            Dismiss
                        </button>
                    </div>
                )}
                
                <QuestionTable
                    questions={questions}

                    onAdd={() => {
                        setEditingQuestion(null);
                        setShowModal(true);
                    }}

                    onEdit={(question) => {
                        setEditingQuestion(question);
                        setShowModal(true);
                    }}

                    onDelete={(id) => setDeletingId(id)}
                />

                <Modal
                    open={showModal}
                    title={editingQuestion ? "Edit Question" : "Add Question"}
                    onClose={() => {
                        setShowModal(false);
                        setEditingQuestion(null);
                    }}
                >

                    <QuestionForm
                        initialData={editingQuestion}
                        onSubmit={saveQuestion}
                        onCancel={() => {
                            setShowModal(false);
                            setEditingQuestion(null);
                        }}
                    />
                </Modal>

                <Modal
                    open={Boolean(deletingId)}
                    title="Delete Question"
                    onClose={() => setDeletingId(null)}
                >
                    <p className="text-[#aaa79d]">
                        Are you sure you want to delete this question? This action cannot be undone.
                    </p>

                    <div className="mt-6 flex justify-end gap-4">
                        <button
                            type="button"
                            onClick={() => setDeletingId(null)}
                            className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-[#e4e1d9] transition hover:bg-white/10"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={confirmDelete}
                            className="rounded-xl border border-[#b95137]/40 bg-[#b95137] px-6 py-3 font-semibold text-white shadow-lg shadow-[#b95137]/30 transition hover:bg-[#a0432c]"
                        >
                            Delete
                        </button>
                    </div>
                </Modal>

                <section className="glass-card mt-8 overflow-hidden rounded-[1.25rem]">
                    <div className="flex flex-col gap-5 border-b border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="eyebrow text-[#b8c26e]">Live lobby</p><h2 className="display-title mt-1 text-2xl text-[#f7f2e9]">Participants</h2>

                            <p className="text-[#aaa79d]">
                                {participants.length} Joined
                            </p>
                        </div>

                        {quizActive ? (
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="flex items-center gap-4 rounded-xl border border-[#b8c26e]/30 bg-[#2d331a]/70 px-5 py-3">
                                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#b8c26e]" />
                                    <div>
                                        <p className="text-sm font-semibold text-[#f7f2e9]">
                                            Question {questionIndex} of {questions.length}
                                        </p>
                                        <p className="text-xs text-[#b8c26e]">
                                            {timeLeft > 0 ? `⏱ ${timeLeft}s remaining` : "Showing leaderboard…"}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={stopQuiz}
                                    className="rounded-xl border border-[#b95137]/40 bg-[#351d17] px-5 py-3 font-semibold text-[#f0ae7d] transition hover:bg-[#4d2d23]"
                                >
                                    Stop Quiz
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={startQuiz}
                                className="olive-button rounded-xl px-6 py-3 font-semibold transition"
                            >
                                Start Quiz
                            </button>
                        )}
                    </div>

                    <div className="space-y-2 p-6">
                        {participants.length === 0 ? (
                            <p className="soft-panel rounded-xl border-dashed px-4 py-7 text-center text-[#aaa79d]">No participants yet. Ask players to join the quiz.</p>
                        ) : (
                            participants.map((participant) => (
                                <div
                                    key={participant.id}
                                    className="soft-panel flex items-center gap-3 rounded-xl p-3 font-medium text-[#e4e1d9]"
                                >
                                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#596427] text-sm font-bold text-white">{participant.name.charAt(0).toUpperCase()}</span>{participant.name}
                                </div>
                            ))
                        )}
                    </div>
                </section>

                <section className="glass-card mt-8 overflow-hidden rounded-[1.25rem]">
                    <div className="border-b border-white/10 p-6">
                        <p className="eyebrow text-[#b8c26e]">Live results</p>
                        <h2 className="display-title mt-1 text-2xl text-[#f7f2e9]">Leaderboard</h2>
                    </div>

                    <div className="p-6">
                        {leaderboard.length === 0 ? (
                            <p className="soft-panel rounded-xl border-dashed px-4 py-7 text-center text-[#aaa79d]">The leaderboard will appear when participants join.</p>
                        ) : (
                            <div className="space-y-3">
                                {leaderboard.map((player, index) => (
                                    <div key={player.code} className="soft-panel flex items-center justify-between rounded-xl p-4">
                                        <div className="flex items-center gap-3">
                                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#596427] text-sm font-bold text-white">#{index + 1}</span>
                                            <div><p className="font-semibold text-[#f7f2e9]">{player.name}</p><p className="text-sm font-medium text-[#aaa79d]">Code: {player.code}</p></div>
                                        </div>
                                        <span className="rounded-lg bg-[#3d4425] px-3 py-1.5 font-bold text-[#dce598]">{player.score} pts</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );

}
