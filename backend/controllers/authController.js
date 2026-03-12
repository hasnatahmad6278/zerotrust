const jwt = require('jsonwebtoken');

const users = [
    { username: 'admin', password: 'cyberadmin', role: 'admin' },
    { username: 'guest', password: 'guest', role: 'guest' }
];

const login = (req, res) => {
    const { username, password } = req.body;
    console.log("Login attempt for:", username);

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        const token = jwt.sign({ role: user.role, username: user.username }, 'CYBER_SECRET', { expiresIn: '1h' });
        return res.json({ token, role: user.role });
    }

    res.status(401).json({ message: "Invalid credentials" });
};

module.exports = { login };
