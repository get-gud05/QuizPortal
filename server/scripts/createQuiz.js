const prisma = require("../prisma/client");

async function main() {

    const existing = await prisma.quiz.findFirst();

    if (existing) {
        console.log("Quiz already exists.");
        return;
    }

    const host = await prisma.host.findFirst();

    if (!host) {
        console.log("No host found. Create a host first.");
        return;
    }

    await prisma.quiz.create({
        data: {
            title: "IEEE Quiz",
            description: "Edit this from the dashboard.",
            hostId: host.id
        }
    });

    console.log("Quiz created successfully.");

}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });