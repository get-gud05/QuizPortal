export default function QuestionTable({
    questions,
    onAdd,
    onEdit,
    onDelete
}) {

    return (

        <section className="overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-xl shadow-slate-200/50">

            <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">

                <div><p className="text-sm font-bold uppercase tracking-[.16em] text-violet-600">Question bank</p><h2 className="mt-1 text-2xl font-bold text-slate-900">Questions</h2></div>

                <button
                    onClick={onAdd}
                    className="rounded-xl bg-indigo-600 px-4 py-2.5 font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
                >
                    + Add Question
                </button>

            </div>

            <div className="overflow-x-auto"><table className="w-full min-w-[560px]">

                <thead>

                    <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-[.12em] text-slate-500">

                        <th className="text-left py-3">#</th>
                        <th className="text-left">Question</th>
                        <th className="text-center">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {questions.map((q, index) => (

                        <tr
                            key={q.id}
                            className="border-b border-slate-100 last:border-0 hover:bg-indigo-50/40"
                        >

                            <td className="py-4 pl-6">
                                <span className="grid h-7 w-7 place-items-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-700">{index + 1}</span>
                            </td>

                            <td>
                                {q.question}
                            </td>

                            <td className="text-center">

                                <button
                                    onClick={() => onEdit(q)}
                                    className="mr-4 font-semibold text-indigo-600 hover:text-indigo-800"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => onDelete(q.id)}
                                    className="font-semibold text-rose-600 hover:text-rose-800"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table></div>

        </section>

    );

}
