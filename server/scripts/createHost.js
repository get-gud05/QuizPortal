const bcrypt = require("bcrypt");
const prisma = require("../prisma/client");

async function main() {

    const passwordHash = await bcrypt.hash("ieeePass1876", 10);

    await prisma.host.updateMany({
        data: {
            username: "AdminAks",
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