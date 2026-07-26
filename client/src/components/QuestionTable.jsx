export default function QuestionTable({
    questions,
    onAdd,
    onEdit,
    onDelete
}) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold">
                    Questions
                </h2>

                <button
                    onClick={onAdd}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                    + Add Question
                </button>

            </div>

            <table className="w-full">

                <thead>

                    <tr className="border-b">

                        <th className="text-left py-3">#</th>
                        <th className="text-left">Question</th>
                        <th className="text-center">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {questions.map((q, index) => (

                        <tr
                            key={q.id}
                            className="border-b"
                        >

                            <td className="py-4">
                                {index + 1}
                            </td>

                            <td>
                                {q.question}
                            </td>

                            <td className="text-center">

                                <button
                                    onClick={() => onEdit(q)}
                                    className="text-blue-600 mr-4"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => onDelete(q.id)}
                                    className="text-red-600"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}