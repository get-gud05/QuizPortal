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
    const [error, setError] = useState("");
    const [correctAnswer, setCorrectAnswer] = useState(1);

    useEffect(() => {
        setError("");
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

        const trimmed = {
            question: question.trim(),
            option1: option1.trim(),
            option2: option2.trim(),
            option3: option3.trim(),
            option4: option4.trim(),
            correctAnswer
        };

        if (
            !trimmed.question ||
            !trimmed.option1 ||
            !trimmed.option2 ||
            !trimmed.option3 ||
            !trimmed.option4
        ) {
            setError("Please fill in the question and all 4 options.");
            return;
        }

        setError("");
        onSubmit(trimmed);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >
            {error && (
                <p className="rounded-xl border border-[#b95137]/40 bg-[#3d2417]/60 px-4 py-3 text-sm text-[#f0ae7d]">
                    {error}
                </p>
            )}
            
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

                <div className="relative">
                    <select
                        value={correctAnswer}
                        onChange={(e) => setCorrectAnswer(Number(e.target.value))}
                        className="field-dark w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-3 pl-4 pr-10 text-[#f7f2e9] outline-none transition focus:bg-white/10"
                    >
                        <option value={1}>Option 1</option>
                        <option value={2}>Option 2</option>
                        <option value={3}>Option 3</option>
                        <option value={4}>Option 4</option>
                    </select>

                    <svg
                        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#aaa79d]"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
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