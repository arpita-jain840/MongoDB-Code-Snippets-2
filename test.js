require('./db'); 
const User = require('./userModel');

async function createUser() {
  const user = new User({
    username: "Arpita123",
    password: "123456", 
    role: "manufacturer"
  });

  await user.save();
  console.log("✅ User Created:", user);
}

async function getUsers() {
  const users = await User.find();
  console.log("📄 All Users:", users);
}

async function updateUser() {
  const updated = await User.updateOne(
    { username: "Arpita123" },
    { password: "updated123" }
  );
  console.log("✏️ User Updated:", updated);
}

async function deleteUser() {
  const deleted = await User.deleteOne({ username: "Arpita123" });
  console.log("🗑️ User Deleted:", deleted);
}

createUser();

