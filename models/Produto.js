import { DataTypes } from "sequelize";
import { sequelize } from "../database.js";

export const Prod = sequelize.define("Produto",{
    nome_prod: DataTypes.STRING,
    preco_prod: DataTypes.DECIMAL(10,2),
    quantidade_prod: DataTypes.INTEGER},
    {tableName: "produtos"})
