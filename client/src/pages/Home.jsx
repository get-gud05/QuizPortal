import { useNavigate } from "react-router-dom";

export default function Home() {

    const navigate = useNavigate();

    return (

        <div className="min-h-screen bg-gray-100 flex items-center justify-center">

            <div className="bg-white rounded-2xl shadow-xl p-10 w-[500px]">

                <h1 className="text-4xl font-bold text-center mb-3">
                    Quiz Portal
                </h1>

                <p className="text-center text-gray-500 mb-10">
                    Welcome! Choose how you would like to continue.
                </p>

                <div className="space-y-6">

                    <button
                        onClick={() => navigate("/login")}
                        className="w-full bg-blue-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Login as Admin
                    </button>

                    <div className="text-center text-gray-400 font-medium">
                        OR
                    </div>

                    <button
                        onClick={() => navigate("/quiz")}
                        className="w-full bg-green-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition"
                    >
                        Join Quiz
                    </button>

                </div>

            </div>

        </div>

    );

}