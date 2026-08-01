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

        if (!initialData) {
            setQuestion("");
            setOption1("");
            setOption2("");
            setOption3("");
            setOption4("");
            setCorrectAnswer(1);
            return;
        }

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
            className="space-y-5"
        >

            <div>

                <label className="mb-2 block text-sm font-semibold text-[#d5795c]">
                    Question
                </label>

                <input
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Enter your question"
                    className="field-dark w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#f7f2e9] outline-none transition placeholder:text-[#8e8b83] focus:bg-white/10"
                />

            </div>

            <div className="grid gap-4 sm:grid-cols-2">

                <div>

                    <label className="mb-2 block text-sm font-semibold text-[#d5795c]">
                        Option 1
                    </label>

                    <input
                        value={option1}
                        onChange={(e) => setOption1(e.target.value)}
                        className="field-dark w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#f7f2e9] outline-none transition placeholder:text-[#8e8b83] focus:bg-white/10"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-semibold text-[#d5795c]">
                        Option 2
                    </label>

                    <input
                        value={option2}
                        onChange={(e) => setOption2(e.target.value)}
                        className="field-dark w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#f7f2e9] outline-none transition placeholder:text-[#8e8b83] focus:bg-white/10"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-semibold text-[#d5795c]">
                        Option 3
                    </label>

                    <input
                        value={option3}
                        onChange={(e) => setOption3(e.target.value)}
                        className="field-dark w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#f7f2e9] outline-none transition placeholder:text-[#8e8b83] focus:bg-white/10"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-semibold text-[#d5795c]">
                        Option 4
                    </label>

                    <input
                        value={option4}
                        onChange={(e) => setOption4(e.target.value)}
                        className="field-dark w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#f7f2e9] outline-none transition placeholder:text-[#8e8b83] focus:bg-white/10"
                    />

                </div>

            </div>

            <div>

                <label className="mb-2 block text-sm font-semibold text-[#d5795c]">
                    Correct Answer
                </label>

                <select
                    value={correctAnswer}
                    onChange={(e) => setCorrectAnswer(Number(e.target.value))}
                    className="field-dark w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#f7f2e9] outline-none transition focus:bg-white/10"
                >
                    <option value={1}>Option 1</option>
                    <option value={2}>Option 2</option>
                    <option value={3}>Option 3</option>
                    <option value={4}>Option 4</option>
                </select>

            </div>

            <div className="flex justify-end gap-4 pt-2">

                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-[#e4e1d9] transition hover:bg-white/10"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="rounded-xl bg-[#d5795c] px-6 py-3 font-semibold text-white shadow-lg shadow-[#d5795c]/30 transition hover:bg-[#c96849]"
                >
                    {initialData ? "Update Question" : "Save Question"}
                </button>

            </div>

        </form>

    );

}