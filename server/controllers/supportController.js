const { Support, Users } = require("../models");
const { DateTime } = require("luxon");

module.exports.postSupport = async (req, res) => {
    const { text } = req.body;
    const userId = req.user.id;

    const currentDate = DateTime.now();
    const formattedDate = currentDate.toFormat("dd.MM.yyyy");

    if (!text) {
        return res.status(400).json({ error: "Text is required field" });
    }

    const newSupport = {
        text: text,
        date: formattedDate,
        userId: userId,
    };

    await Support.create(newSupport);
    res.json({newSupport});
};

module.exports.getSupports = async (req, res) => {
    try {
        const supports = await Support.findAll();
        const supportData = supports.map(async (support) => {
            const user = await Users.findOne({ where: { id: support.userId } });
            return {
                text: support.text,
                email: user.email,
                date: support.date,
            };
        });
        const allSupportData = await Promise.all(supportData);
        res.json(allSupportData);
    } catch (error) {
        console.error("Ошибка при получении обращений в поддержку:", error);
        res.status(500).json({ error: "Произошла ошибка при получении обращений в поддержку" });
    }
};