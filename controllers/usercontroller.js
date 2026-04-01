import db from "../models/index.js";

export const getUsers = async (req, res) => {
  const users = await db.User.findAll();
  res.json(users);
};