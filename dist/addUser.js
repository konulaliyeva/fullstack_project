"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("@/server/prisma"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
async function addUser() {
    const hashedPassword = await bcryptjs_1.default.hash("123456", 10);
    await prisma_1.default.user.create({
        data: {
            username: "testuser",
            password: hashedPassword,
        },
    });
    console.log("User created");
}
addUser()
    .catch(console.error)
    .finally(() => process.exit());
