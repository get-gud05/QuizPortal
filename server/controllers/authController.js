const prisma = require("../prisma/client");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    try {

        const { username, password } = req.body;

        const host = await prisma.host.findUnique({
            where: {
                username
            }
        });

        if (!host) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const valid = await bcrypt.compare(password, host.passwordHash);

        if (!valid) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: host.id,
                username: host.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.json({
            token
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }
};