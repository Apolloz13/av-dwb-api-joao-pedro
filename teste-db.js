import { prisma } from "./src/config/prisma.js";

console.log(await prisma.anime.findMany());
await prisma.$disconnect();