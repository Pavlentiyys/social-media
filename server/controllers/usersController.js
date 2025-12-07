const bcrypt = require("bcrypt");
const { Users, Cities, Posts, Likes } = require("../models");
const {sign} = require("jsonwebtoken");

module.exports.regUser = async (req, res) => {
    try {
        const { name, email, cityId, phone, password } = req.body;
        const imageUrl = req.file;

        const existingUser = await Users.findOne({ where: { email: email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
        }

        const hash = await bcrypt.hash(password, 10);

        await Users.create({
            name: name,
            image: imageUrl.filename,
            email: email,
            phone: phone,
            cityId: cityId,
            password: hash,
            role: 0,
        });

        res.json('SUCCESS');
    } catch (error) {
        console.error('Ошибка при регистрации пользователя:', error);
        res.status(500).json({ error: 'Произошла ошибка при регистрации пользователя' });
    }
};

module.exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await Users.findOne({ where: { email: email } });
        if (!user) {
            return res.status(400).json({ error: "User doesn't exist" });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ error: "Wrong email or password" });
        }

        const accessToken = sign(
            { email: user.email, id: user.id },
            "importantsecret"
        );

        res.json({ token: accessToken, email: email, id: user.id });
    } catch (error) {
        console.error("Ошибка при авторизации пользователя", error);
        res.status(500).json({ error: "Произошла ошибка при авторизации пользователя" });
    }
};

module.exports.changePassword = async (req, res) => {
    const { password, newPassword } = req.body;
    const userId = req.user.id;

    try {
        const user = await Users.findByPk(userId);

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({ error: "Incorrect old password" });
        }

        const hashedNewPassword = await bcrypt.hash(newPassword, 10);

        await Users.update({ password: hashedNewPassword }, { where: { id: userId } });

        res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
        console.error("Error updating password:", error);
        res.status(500).json({ error: "Failed to update password" });
    }
};
module.exports.authUser = async (req, res) => {
    try {
        const auth = req.user;
        const user = await Users.findOne({ where: { email: req.user.email } });

        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        let city = null;
        if (user.cityId) {
            city = await Cities.findOne({ where: { id: user.cityId } });
        }

        const avatar = user.image;
        const role = user.role;
        
        res.json({ auth, avatar, role, city });
    } catch (error) {
        console.error('Ошибка при аутентификации пользователя:', error);
        res.status(500).json({ error: 'Произошла ошибка при аутентификации пользователя' });
    }
};
module.exports.getProfile = async (req, res) => {
    const user = await Users.findByPk(req.user.id);
    const city = await Cities.findOne({where: {id: user.cityId}});
    res.json({user, city});
};

module.exports.getProfileBar = async (req, res) => {
    try {
        const email = req.user.email;
        const user = await Users.findOne({where: {email: email}});
        const avatar = user.image;
        res.json({email, avatar});
    } catch (error) {
        res.json("Failed fetch request")
    }
};

module.exports.getUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await Users.findByPk(userId);
        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }
        const city = await Cities.findOne({ where: { id: user.cityId } });
        res.json({ user, city });
    } catch (error) {
        console.error('Ошибка при получении пользователя:', error);
        res.status(500).json({ error: 'Произошла ошибка при получении пользователя' });
    }
};

module.exports.editProfile = async (req, res) => {
    const userId = req.user.id;
    const { name, email, cityId, phone } = req.body;
    const imageUrl = req.file;

    try {
        const existingUser = await Users.findByPk(userId);

        const editedFields = {
            name: name,
            email: email,
            cityId: cityId,
            phone: phone,
            image: imageUrl ? imageUrl.filename : existingUser.image,
        }
        const updatedUser = await Users.update(editedFields, {where: {id: userId}});
        
        if (updatedUser[0] === 1) {
            res.json({ success: true, message: "User updated success!"});
        } else {
            res.status(404).json({ success: false, error: "User not found or no changes were made"});
        }
    } catch (error) {
        console.error("Error updating user", error);
        res.status(505).json({error: "Failed to update user"});
    }
};

module.exports.getMyPosts = async (req, res) => {
    const user = req.user.id;
    const myPosts = await Posts.findAll({where: {userId: user}});
    res.json(myPosts);
};

module.exports.userRating = async (req, res) => {
    try {
        const allUsers = await Users.findAll();

        const userRating = await Promise.all(allUsers.map(async (user) => {
            const myPosts = await Posts.findAll({ where: { userId: user.id }});
            const idMyPosts = myPosts.map(post => post.id); // Извлекаем все id постов пользователя
            const likesCount = await Likes.count({ where: { postId: idMyPosts } });
            return {
                id: user.id,
                name: user.name,
                image: user.image,
                postCount: likesCount,
            };
        }));

        res.json(userRating);
    } catch (error) {
        console.error('Ошибка при получении рейтинга пользователей:', error);
        res.status(500).json({ error: 'Произошла ошибка при получении рейтинга пользователей' });
    }
};

module.exports.userRoles = async (req, res) => {
    const users = await Users.findAll();
    res.json(users);
};

module.exports.changeRole = async (req, res) => {
    const userId = req.params.id;
    try {
        const { role } = req.body;

        // Находим пользователя по ID
        const user = await Users.findByPk(userId);

        if (!user) {
            return res.status(404).json({ error: "Пользователь не найден" });
        }

        // Обновляем роль пользователя
        await user.update({ role: role });

        // Отправляем обновленные данные
        res.json({ success: true, message: "Роль пользователя успешно обновлена" });
    } catch (error) {
        console.error("Ошибка при изменении роли пользователя:", error);
        res.status(500).json({ error: "Произошла ошибка при изменении роли пользователя" });
    }
};

