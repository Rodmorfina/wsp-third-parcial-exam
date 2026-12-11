import { Model, DataTypes } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();
interface ICategory extends Model {
    //Necessary fields for the database 
    id: number,
    name: string,
    description: string,
    //These are bcz i wanted to put them, anyways, they are in the Frank's database, so...
    isActive: boolean,
    createdAt: Date,
    updatedAt: Date
}

//Similar model as the profesor's database
const Category = sequelize.define<ICategory>(
    "Categories",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        description: {
            type:  DataTypes.STRING,
            allowNull: false,
        },
        //Frank's database fields ;)
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
        }
    },
    { timestamps: true },
);

export default Category;
