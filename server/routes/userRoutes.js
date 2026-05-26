const router = require("express").Router();

const User = require("../models/User");

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");


router.get(
    "/",
    authMiddleware,
    async (req, res) => {

        const users = await User.find();

        res.json(users);
    }
);

router.post(
    "/",
    authMiddleware,
    roleMiddleware(["admin"]),
    async (req, res) => {

        const user = await User.create(req.body);

        res.json(user);
    }
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    async (req, res) => {

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(user);
    }
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    async (req, res) => {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "Користувач видалений",
        });
    }
);

module.exports = router;