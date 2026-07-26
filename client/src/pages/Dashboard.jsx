import { useEffect, useState } from "react";
import api from "../services/api";
import QuizInfo from "../components/QuizInfo";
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
            <h2 className="text-center mt-10">
                Loading...
            </h2>
        );
    }

    return (

        <div className="max-w-6xl mx-auto p-8">
            
            <div className="flex justify-between items-center mb-8">

                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <button
                    onClick={logout}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                    Logout
                </button>

            </div>
            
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

            <div className="bg-white rounded-xl shadow p-6 mt-8">

                <div className="flex justify-between items-center">

                    <div>

                        <h2 className="text-2xl font-bold">
                            Participants
                        </h2>

                        <p className="text-gray-500">
                            {participants.length} Joined
                        </p>

                    </div>

                    <button
                        onClick={startQuiz}
                        className="bg-green-600 text-white px-6 py-3 rounded-lg"
                    >
                        Start Quiz
                    </button>

                </div>

                <div className="mt-6 space-y-2">

                    {participants.length === 0 ? (

                        <p className="text-gray-500">
                            No participants yet.
                        </p>

                    ) : (

                        participants.map((participant) => (

                            <div
                                key={participant.id}
                                className="border rounded-lg p-3"
                            >
                                {participant.name}
                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>

    );

}