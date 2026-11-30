import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = Router();
const prisma = new PrismaClient();

router.get("/users", authenticate, authorize("ADMIN"), async (req, res) => {
    const users = await prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true }
    });
    res.status(200).json(users);
});

export default router;