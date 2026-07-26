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
    const [editingQuestion, setEditingQuestion] = useState(null);

    useEffect(() => {

        loadData();

    }, []);

    useEffect(() => {

        socket.connect();

        socket.on("participantsUpdated", (data) => {
            setParticipants(data);
        });

        return () => {

            socket.off("participantsUpdated");

            socket.disconnect();

        };

    }, []);

    function logout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    function startQuiz() {

        socket.emit("startQuiz");

    }

    async function loadData() {
        const quizRes = await api.get("/quiz");
        const questionRes = await api.get("/questions");

        setQuiz(quizRes.data);
        setQuestions(questionRes.data);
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

    async function deleteQuestion(id) {

        if (!window.confirm("Delete this question?")) {
            return;
        }

        try {

            await api.delete(`/questions/${id}`);

            await loadData();

        } catch (err) {

            console.error(err);

        }

    }

    if (!quiz) {
        return (
            <div className="grid min-h-screen place-items-center"><div className="rounded-2xl bg-white px-6 py-4 font-semibold text-slate-600 shadow-lg">Loading your quiz…</div></div>
        );
    }

    return (

        <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
            
            <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div><p className="text-sm font-bold uppercase tracking-[.18em] text-violet-600">Host console</p><h1 className="mt-1 text-4xl font-bold tracking-tight text-slate-900">Quiz dashboard</h1><p className="mt-2 text-slate-500">Create questions, manage players, and launch when ready.</p></div>

                <button
                    onClick={logout}
                    className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                    Logout
                </button>

            </header>
            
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

                onDelete={deleteQuestion}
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

            <section className="mt-8 overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-xl shadow-slate-200/50">

                <div className="flex flex-col gap-5 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <p className="text-sm font-bold uppercase tracking-[.16em] text-violet-600">Live lobby</p><h2 className="mt-1 text-2xl font-bold text-slate-900">Participants</h2>

                        <p className="text-gray-500">
                            {participants.length} Joined
                        </p>

                    </div>

                    <button
                        onClick={startQuiz}
                        className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-100 transition hover:bg-emerald-600"
                    >
                        Start Quiz
                    </button>

                </div>

                <div className="space-y-2 p-6">

                    {participants.length === 0 ? (

                        <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-7 text-center text-slate-500">No participants yet. Ask players to join the quiz.</p>

                    ) : (

                        participants.map((participant) => (

                            <div
                                key={participant.id}
                                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 font-medium text-slate-700"
                            >
                                <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">{participant.name.charAt(0).toUpperCase()}</span>{participant.name}
                            </div>

                        ))

                    )}

                </div>

            </section>

        </main>

    );

}
