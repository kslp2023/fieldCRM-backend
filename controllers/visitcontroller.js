import db from "../models/index.js";

export const getVisits = async (req, res) => {
  const visits = await db.Visit.findAll({ include: db.User });
  res.json(visits);
};