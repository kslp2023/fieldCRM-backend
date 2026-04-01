import Sequelize from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";
import Visit from "./Visit.js";

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = User(sequelize, Sequelize);
db.Visit = Visit(sequelize, Sequelize);

db.User.hasMany(db.Visit);
db.Visit.belongsTo(db.User);

export default db;