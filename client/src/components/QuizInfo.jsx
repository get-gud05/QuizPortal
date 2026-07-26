export default function QuizInfo({ quiz, onEdit }) {
    return (
        <div className="bg-white rounded-xl shadow p-6 mb-8">

            <div className="flex justify-between items-start">

                <div>

                    <h2 className="text-3xl font-bold">
                        {quiz.title}
                    </h2>

                    <p className="text-gray-600 mt-2">
                        {quiz.description}
                    </p>

                </div>

                <button
                    onClick={onEdit}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    Edit Quiz
                </button>

            </div>

        </div>
    );
}