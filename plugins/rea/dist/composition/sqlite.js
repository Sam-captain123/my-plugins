import { SqliteDatabaseService } from "../application/sqlite/SqliteDatabaseService.js";
import { SqliteDatabaseProvider } from "../sqlite/SqliteDatabaseProvider.js";
export const createSqliteDatabaseService = (environment = process.env) => new SqliteDatabaseService(new SqliteDatabaseProvider(environment));
