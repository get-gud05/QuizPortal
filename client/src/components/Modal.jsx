export default function Modal({ open, title, children, onClose }) {

    if (!open) return null;

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-5 py-8 backdrop-blur-sm">

            <div className="w-full max-w-2xl overflow-hidden rounded-[1.75rem] bg-white shadow-2xl shadow-slate-950/30">

                <div className="flex items-center justify-between border-b border-slate-100 p-6">

                    <h2 className="text-2xl font-bold">
                        {title}
                    </h2>

                    <button
                        onClick={onClose}
                        className="grid h-9 w-9 place-items-center rounded-full text-2xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        ×
                    </button>

                </div>

                <div className="p-6 sm:p-8">

                    {children}

                </div>

            </div>

        </div>

    );

}
