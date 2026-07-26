export default function QuestionTable({
    questions,
    onAdd,
    onEdit,
    onDelete
}) {

    return (

        <section className="glass-card overflow-hidden rounded-[1.25rem]">

            <div className="flex flex-col gap-4 border-b border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between">

                <div><p className="eyebrow">Question bank</p><h2 className="display-title mt-1 text-3xl text-[#f7f2e9]">Questions</h2></div>

                <button
                    onClick={onAdd}
                    className="coral-button rounded-xl px-4 py-2.5 font-semibold transition"
                >
                    + Add Question
                </button>

            </div>

            <div className="overflow-x-auto"><table className="w-full min-w-[560px]">

                <thead>

                    <tr className="border-b border-white/10 bg-black/10 text-xs uppercase tracking-[.12em] text-[#aaa79d]">

                        <th className="py-3 pl-6 text-left">#</th>
                        <th className="text-left">Question</th>
                        <th className="text-center">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {questions.map((q, index) => (

                        <tr
                            key={q.id}
                            className="border-b border-white/8 last:border-0 hover:bg-white/4"
                        >

                            <td className="py-4 pl-6">
                                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#4d2d23] text-sm font-bold text-[#f0ae7d]">{index + 1}</span>
                            </td>

                            <td>
                                {q.question}
                            </td>

                            <td className="text-center">

                                <button
                                    onClick={() => onEdit(q)}
                                    className="mr-4 font-semibold text-[#b8c26e] hover:text-[#dce598]"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => onDelete(q.id)}
                                    className="font-semibold text-[#d5795c] hover:text-[#f0ae7d]"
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
