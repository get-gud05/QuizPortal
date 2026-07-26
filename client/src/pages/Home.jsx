import { useNavigate } from "react-router-dom";

export default function Home() {

    const navigate = useNavigate();

    return (

        <main className="screen-shell min-h-screen px-5 py-10 sm:px-8 lg:px-12">
            <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
                <section className="glass-card grid w-full overflow-hidden rounded-[1.25rem] lg:grid-cols-[1.1fr_.9fr]">
                    <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_90%_30%,rgba(169,86,56,.32),transparent_27rem),linear-gradient(135deg,#211611,#382117_52%,#171d13)] p-8 text-white sm:p-14">
                        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#a95038]/25 blur-2xl" />
                        <div className="relative">
                            <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-semibold tracking-wide text-[#e4e1d9]">
                                <span className="h-2 w-2 rounded-full bg-[#d5795c]" /> LIVE QUIZ PLATFORM
                            </div>
                            <p className="eyebrow mb-5">Quizly</p>
                            <h1 className="display-title max-w-md text-5xl leading-tight sm:text-6xl">Make every question count.</h1>
                            <p className="mt-6 max-w-md text-lg leading-8 text-[#c7c0b5]">Build engaging quizzes, invite your players, and follow every answer as it happens.</p>
                            <div className="mt-12 flex gap-8 text-sm text-[#c7c0b5]">
                                <div><strong className="block text-2xl text-[#f7f2e9]">Live</strong>scoring</div>
                                <div><strong className="block text-2xl text-[#f7f2e9]">Fast</strong>setup</div>
                                <div><strong className="block text-2xl text-[#f7f2e9]">Simple</strong>to join</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center bg-[radial-gradient(ellipse_at_100%_0%,rgba(108,126,57,.18),transparent_20rem)] p-8 sm:p-14">
                        <p className="eyebrow text-[#b8c26e]">Welcome</p>
                        <h2 className="display-title mt-3 text-4xl text-[#f7f2e9]">Choose your experience</h2>
                        <p className="muted-copy mt-3">Host a polished session or join the action as a participant.</p>

                        <div className="mt-10 space-y-4">

                    <button
                        onClick={() => navigate("/login")}
                        className="coral-button group flex w-full items-center justify-between rounded-xl px-6 py-5 text-left text-lg font-semibold transition hover:-translate-y-0.5"
                    >
                        <span><span className="mr-3 text-xl">✦</span>Host a quiz</span><span className="transition group-hover:translate-x-1">→</span>
                    </button>

                    <button
                        onClick={() => navigate("/quiz")}
                        className="group flex w-full items-center justify-between rounded-xl border border-white/12 bg-white/4 px-6 py-5 text-left text-lg font-semibold text-[#e4e1d9] transition hover:-translate-y-0.5 hover:border-[#b8c26e]/50 hover:bg-[#303724]/40"
                    >
                        <span><span className="mr-3 text-xl">◉</span>Join a quiz</span><span className="transition group-hover:translate-x-1">→</span>
                    </button>
                        </div>
                    </div>
                </section>
                </div>
        </main>

    );

}
