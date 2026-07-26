import { useNavigate } from "react-router-dom";

export default function Home() {

    const navigate = useNavigate();

    return (

        <main className="min-h-screen px-5 py-10 sm:px-8 lg:px-12">
            <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
                <section className="grid w-full overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 shadow-2xl shadow-indigo-950/10 backdrop-blur lg:grid-cols-[1.1fr_.9fr]">
                    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-violet-700 p-8 text-white sm:p-14">
                        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-2xl" />
                        <div className="relative">
                            <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide">
                                <span className="h-2 w-2 rounded-full bg-cyan-300" /> LIVE QUIZ PLATFORM
                            </div>
                            <p className="mb-5 text-sm font-bold uppercase tracking-[.24em] text-indigo-200">Quizly</p>
                            <h1 className="max-w-md text-4xl font-black leading-tight sm:text-5xl">Make every question count.</h1>
                            <p className="mt-6 max-w-md text-lg leading-8 text-indigo-100">Build engaging quizzes, invite your players, and follow every answer as it happens.</p>
                            <div className="mt-12 flex gap-8 text-sm text-indigo-100">
                                <div><strong className="block text-2xl text-white">Live</strong>scoring</div>
                                <div><strong className="block text-2xl text-white">Fast</strong>setup</div>
                                <div><strong className="block text-2xl text-white">Simple</strong>to join</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center p-8 sm:p-14">
                        <p className="text-sm font-bold uppercase tracking-[.2em] text-violet-600">Welcome</p>
                        <h2 className="mt-3 text-3xl font-bold text-slate-900">Choose your experience</h2>
                        <p className="mt-3 text-slate-500">Host a polished session or join the action as a participant.</p>

                        <div className="mt-10 space-y-4">

                    <button
                        onClick={() => navigate("/login")}
                        className="group flex w-full items-center justify-between rounded-2xl bg-indigo-600 px-6 py-5 text-left text-lg font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl"
                    >
                        <span><span className="mr-3 text-xl">✦</span>Host a quiz</span><span className="transition group-hover:translate-x-1">→</span>
                    </button>

                    <button
                        onClick={() => navigate("/quiz")}
                        className="group flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 py-5 text-left text-lg font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-violet-200 hover:bg-violet-50"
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
