const prisma = require("../prisma/client");

async function getQuiz(req, res) {

    try {

        const quiz = await prisma.quiz.findFirst();

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        res.json(quiz);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Failed to fetch quiz"
        });

    }

}

async function updateQuiz(req, res) {

    try {

        const { title, description } = req.body;

        const existing = await prisma.quiz.findFirst();

        if (!existing) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        const quiz = await prisma.quiz.update({
            where: {
                id: existing.id
            },
            data: {
                title,
                description
            }
        });

        res.json(quiz);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Failed to update quiz"
        });

    }

}


module.exports = {
    getQuiz,
    updateQuiz
};

