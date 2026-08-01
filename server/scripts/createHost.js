const bcrypt = require("bcrypt");
const prisma = require("../prisma/client");

async function ensureAdmin() {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !password) {
        throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD must be set in the environment.");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const host = await prisma.host.upsert({
        where: { username },
        update: {
            passwordHash
        },
        create: {
            username,
            passwordHash
        }
    });

    console.log(`Admin host ready: ${host.username}`);
    return host;
}

if (require.main === module) {
    ensureAdmin()
        .catch(console.error)
        .finally(async () => {
            await prisma.$disconnect();
        });
}

module.exports = ensureAdmin;