const bcrypt = require("bcrypt");
const prisma = require("../prisma/client");

async function main() {

    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    await prisma.host.updateMany({
        data: {
            username: process.env.ADMIN_USERNAME,
            passwordHash
        }
    });

    console.log("Host updated.");

}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });