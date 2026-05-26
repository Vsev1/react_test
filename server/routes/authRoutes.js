const router = require("express").Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");


router.post("/register", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const candidate = await User.findOne({ email });

        if (candidate) {
            return res.status(400).json({
                message: "Користувач з такою електронною адресою вже існує",
            });
        }

        const hashPassword = await bcrypt.hash(password, 5);

        const user = await User.create({
            name,
            email,
            password: hashPassword,
            role,
        });

        res.json(user);

    } catch (e) {
        res.status(500).json({
            message: "Помилка серверу",
        });
    }
});


router.post("/login", async (req, res) => {

    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Користувача не знайдено",
            });
        }

        const isPassValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPassValid) {
            return res.status(400).json({
                message: "Пароль не вірний",
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "24h",
            }
        );

        res.json({
            token,
            user,
        });

    } catch (e) {
        res.status(500).json({
            message: "Помилка серверу",
        });
    }
});

module.exports = router;