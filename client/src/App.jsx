import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import JoinQuiz from "./pages/JoinQuiz";
import Lobby from "./pages/Lobby";
import Quiz from "./pages/Quiz";
import Leaderboard from "./pages/Leaderboard";
import HostLogin from "./pages/HostLogin";
import Dashboard from "./pages/Dashboard";
import QuizBuilder from "./pages/QuizBuilder";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/join" element={<JoinQuiz />} />
        <Route path="/lobby" element={<Lobby />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/leaderboard" element={<Leaderboard />} />

        <Route path="/host/login" element={<HostLogin />} />
        <Route path="/host/dashboard" element={<Dashboard />} />
        <Route path="/host/quiz-builder" element={<QuizBuilder />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;