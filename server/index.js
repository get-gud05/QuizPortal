const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("Quiz API Running");
});

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

const participants = [];

const { v4: uuidv4 } = require("uuid");

io.on("connection", (socket) => {

    console.log("Connected:", socket.id);

    socket.on("joinQuiz", (name) => {

        const participant = {
            id: socket.id,
            name,
            code: uuidv4().substring(0, 6).toUpperCase()
        };

        participants.push(participant);

        socket.emit("joined", participant);

        io.emit("participantsUpdated", participants);

        console.log(participants);

    });

    socket.on("startQuiz", () => {

        console.log("Quiz Started");

        io.emit("quizStarted");

    });

    socket.on("disconnect", () => {

        const index = participants.findIndex(
            p => p.id === socket.id
        );

        if (index !== -1)
            participants.splice(index, 1);

        io.emit("participantsUpdated", participants);

        console.log("Disconnected");

    });

});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});