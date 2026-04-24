import { DataSource } from "typeorm"

export const AppDataSource = new DataSource({
    type: "sqlite",
    "database": "./src/database/db.sqlite",
    entities: ["./src/entities/*.ts"],
    migrations: ["./src/database/migrations/*.ts"],
})


