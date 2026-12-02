import { config } from "dotenv";
import { PrismaClient } from "./generated/prisma/client";

config({ path: new URL("./.env", import.meta.url) });

export const prismaClient = new PrismaClient();
