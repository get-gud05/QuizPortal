import { useState, useEffect } from "react";

export default function QuestionForm({
    initialData,
    onSubmit,
    onCancel
}) {

    const [question, setQuestion] = useState("");
    const [option1, setOption1] = useState("");
    const [option2, setOption2] = useState("");
    const [option3, setOption3] = useState("");
    const [option4, setOption4] = useState("");
    const [correctAnswer, setCorrectAnswer] = useState(1);

    useEffect(() => {

        if (!initialData) return;

        setQuestion(initialData.question);
        setOption1(initialData.option1);
        setOption2(initialData.option2);
        setOption3(initialData.option3);
        setOption4(initialData.option4);
        setCorrectAnswer(initialData.correctAnswer);

    }, [initialData]);

    function handleSubmit(e) {

        e.preventDefault();

        onSubmit({
            question,
            option1,
            option2,
            option3,
            option4,
            correctAnswer
        });

    }

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >

            <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                placeholder="Question"
                value={question}
                onChange={(e)=>setQuestion(e.target.value)}
            />

            <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                placeholder="Option 1"
                value={option1}
                onChange={(e)=>setOption1(e.target.value)}
            />

            <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                placeholder="Option 2"
                value={option2}
                onChange={(e)=>setOption2(e.target.value)}
            />

            <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                placeholder="Option 3"
                value={option3}
                onChange={(e)=>setOption3(e.target.value)}
            />

            <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                placeholder="Option 4"
                value={option4}
                onChange={(e)=>setOption4(e.target.value)}
            />

            <select
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                value={correctAnswer}
                onChange={(e)=>setCorrectAnswer(Number(e.target.value))}
            >
                <option value={1}>Option 1</option>
                <option value={2}>Option 2</option>
                <option value={3}>Option 3</option>
                <option value={4}>Option 4</option>
            </select>

            <div className="flex justify-end gap-4">

                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-xl border border-slate-200 px-5 py-2.5 font-medium text-slate-600 transition hover:bg-slate-50"
                >
                    Cancel
                </button>

                <button
                    className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
                >
                    Save Question
                </button>

            </div>

        </form>

    );

}
