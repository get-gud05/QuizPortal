const prisma = require("../prisma/client");
const bcrypt = require("bcrypt");

async function main() {
    const username = "admin";
    const password = "admin123";

    const existing = await prisma.host.findUnique({
        where: {
            username
        }
    });

    if (existing) {
        console.log("Host already exists.");
        return;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await prisma.host.create({
        data: {
            username,
            passwordHash
        }
    });

    console.log("Host created successfully.");
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });