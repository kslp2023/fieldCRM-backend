export default (sequelize, DataTypes) => {
  const Visit = sequelize.define("Visit", {
    location: DataTypes.STRING,
    purpose: DataTypes.STRING,
    date: DataTypes.DATE,
  });
  return Visit;
};