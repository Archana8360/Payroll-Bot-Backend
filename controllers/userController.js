const User = require("../models/User");

exports.getUsers = async (req, res) => {
  try {
    const { role, roles, name, email, phone } = req.query;

    const filter = {};

    // 🔹 Single or multiple roles
    if (role) {
      filter.role = role;
    } else if (roles) {
      filter.role = { $in: roles.split(",") };
    }

    // 🔹 Optional name/email/phone filters (case-insensitive partial match)
    if (name) {
      filter.name = { $regex: name, $options: "i" };
    }

    if (email) {
      filter.email = { $regex: email, $options: "i" };
    }

    if (phone) {
      filter.phone = { $regex: phone, $options: "i" };
    }

    const users = await User.find(filter).select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

exports.addUser = async (req, res) => {
  const { name, email, phone, password, role } = req.body;
  const user = new User({ name, email, phone, password, role, createdAt: Date.now(), updatedAt: Date.now() });
  await user.save();
  res.status(201).json(user);
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Remove password from updates if present
    const { password, ...updates } = req.body;
    updates.updatedAt = Date.now();

    const updatedUser = await User.findByIdAndUpdate(id, updates, { new: true }).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Failed to update user" });
  }
};


exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};
