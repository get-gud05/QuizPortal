const prisma = require("../prisma/client");

async function createQuiz(req, res) {

    try {

        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        const quiz = await prisma.quiz.create({
            data: {
                title,
                description,
                hostId: req.user.id
            }
        });

        res.status(201).json(quiz);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Failed to create quiz"
        });

    }

}

module.exports = {
    createQuiz
};