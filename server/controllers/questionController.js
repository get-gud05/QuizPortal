const prisma = require("../prisma/client");

async function addQuestion(req, res) {
    try {
        const {
            question,
            option1,
            option2,
            option3,
            option4,
            correctAnswer
        } = req.body;

        if (
            !question ||
            !option1 ||
            !option2 ||
            !option3 ||
            !option4
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const answerNum = Number(correctAnswer);
        if (!Number.isInteger(answerNum) || answerNum < 1 || answerNum > 4) {
            return res.status(400).json({
                message: "correctAnswer must be an integer between 1 and 4"
            });
        }

        const quiz = await prisma.quiz.findFirst();

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        const count = await prisma.question.count();

        const newQuestion = await prisma.question.create({
            data: {
                question,
                option1,
                option2,
                option3,
                option4,
                correctAnswer: answerNum,
                order: count + 1,
                quizId: quiz.id
            }
        });

        res.status(201).json(newQuestion);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Failed to add question"
        });

    }

}

async function getQuestions(req, res) {
    try {
        const questions = await prisma.question.findMany({
            orderBy: {
                order: "asc"
            }
        });

        res.json(questions);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to fetch questions"
        });

    }
}

async function updateQuestion(req, res) {
    try {
        const { id } = req.params;

        const {
            question,
            option1,
            option2,
            option3,
            option4,
            correctAnswer
        } = req.body;
        
        if (correctAnswer !== undefined) {
            const answerNum = Number(correctAnswer);
            if (!Number.isInteger(answerNum) || answerNum < 1 || answerNum > 4) {
                return res.status(400).json({
                    message: "correctAnswer must be an integer between 1 and 4"
                });
            }
        }

        const updatedQuestion = await prisma.question.update({
            where: {
                id: Number(id)
            },
            data: {
                question,
                option1,
                option2,
                option3,
                option4,
                correctAnswer: correctAnswer !== undefined ? Number(correctAnswer) : undefined
            }
        });

        res.json(updatedQuestion);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to update question"
        });

    }

}

async function deleteQuestion(req, res) {
    try {
        const { id } = req.params;

        await prisma.question.delete({
            where: {
                id: Number(id)
            }
        });

        res.json({
            message: "Question deleted successfully"
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to delete question"
        });

    }
}

module.exports = {
    addQuestion,
    getQuestions,
    updateQuestion,
    deleteQuestion
};