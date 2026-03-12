const axios = require('axios');
const crypto = require('crypto');

const getIpCheck = async (req, res) => {
    try {
        const response = await axios.get('https://ipwho.is/');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch IP data' });
    }
};

const getBreachCheck = async (req, res) => {
    try {
        const { password } = req.body;
        if (!password) {
            return res.status(400).json({ error: 'Password is required' });
        }

        const sha1Password = crypto.createHash('sha1').update(password).digest('hex').toUpperCase();
        const prefix = sha1Password.substring(0, 5);
        const suffix = sha1Password.substring(5);

        const response = await axios.get(`https://api.pwnedpasswords.com/range/${prefix}`);
        const hashes = response.data.split('\n');

        let pwnedCount = 0;
        for (let line of hashes) {
            const [hash, count] = line.trim().split(':');
            if (hash === suffix) {
                pwnedCount = parseInt(count, 10);
                break;
            }
        }

        res.json({ pwned: pwnedCount > 0, count: pwnedCount });
    } catch (error) {
        res.status(500).json({ error: 'Failed to check breach status' });
    }
};

const getAuditLogs = (req, res) => {
    // Mock audit logs
    const logs = [
        { id: 1, action: 'LOGIN_ATTEMPT', status: 'FAILED', ip: '192.168.1.105', timestamp: new Date().toISOString() },
        { id: 2, action: 'PORT_SCAN', status: 'DETECTED', ip: '45.33.32.156', timestamp: new Date().toISOString() },
        { id: 3, action: 'LOGIN_SUCCESS', status: 'SUCCESS', ip: '10.0.0.5', timestamp: new Date().toISOString() }
    ];
    res.json(logs);
};

module.exports = { getIpCheck, getBreachCheck, getAuditLogs };
