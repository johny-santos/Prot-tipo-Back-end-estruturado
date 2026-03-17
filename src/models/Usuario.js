const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Usuario = sequelize.define(
  "USUARIO",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    nome: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    email: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true,
    },

    senha: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    tipoUsuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    foto: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "USUARIO",
    timestamps: false,
  }
);

module.exports = Usuario;