import User from "../models/User.js";

// ✅ Create or update user
export const saveUser = async (req, res) => {
  try {
    const { name, email, kiteImage } = req.body;

    if (!name || !email || !kiteImage) {
      return res.status(400).json({ error: "name, email, kiteImage required" });
    }

    const user = await User.findOneAndUpdate(
      { email },
      { name, kiteImage },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.json({ user });
  } catch (err) {
    console.error("saveUser error:", err);
    res.status(500).json({ error: "Server error creating/updating user" });
  }
};

// ✅ Get all users
export const getUsers = async (_req, res) => {
  try {
    const users = await User.find().sort({ createdAt: 1 });
    res.json({ users });
  } catch (err) {
    console.error("getUsers error:", err);
    res.status(500).json({ error: "Server error fetching users" });
  }
};
