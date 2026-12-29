import { useEffect } from "react";

export default function Modal({ open, title, children, onClose }) {
    useEffect(() => {
        if (!open) return;
        function handleKeyDown(e) {
            if (e.key === "Escape") {
                onClose();
            }
        }
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open, onClose]);
    
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e1118]/75 backdrop-blur-md px-5 py-8">

            <div className="glass-card w-full max-w-2xl overflow-hidden rounded-[1.75rem]">
                <div className="flex items-center justify-between border-b border-white/10 px-8 py-6">
                    <div>
                        <p className="eyebrow text-[#d5795c]">
                            Quiz Manager
                        </p>

                        <h2 className="display-title mt-1 text-3xl text-[#f7f2e9]">
                            {title}
                        </h2>
                    </div>

                    <button
                        onClick={onClose}
                        className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-2xl text-[#aaa79d] transition hover:bg-white/10 hover:text-[#f7f2e9]"
                    >
                        ×
                    </button>
                </div>

                <div className="p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}