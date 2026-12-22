const mongoose = require('mongoose');
const userModel = require('../Model/userModel');

// Create a new user
const createUser = async (req, res) => {
    try {
        const { username, email, password, phone, gender } = req.body;

        const existing = await userModel.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const phoneExists = await userModel.findOne({ phone });
        if (phoneExists) {
            return res.status(400).json({ message: 'Phone number already exists' });
        }
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 3);

    // create user
    const user = new userModel({ username, email, password, phone, gender });
    await user.save();
    res.status(201).json({ message: 'User created successfully', user });
}
catch (error) {
    res.status(500).json({ message: 'Error creating user', error });
}

// login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.status(200).json({ message: 'Login successful', user });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
};

// module.exports
module.exports = {
    createUser,
    loginUser
};