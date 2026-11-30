import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();
const prisma = new PrismaClient();

router.get("/me", authenticate, async (req, res) => {
    const user = await prisma.user.findUnique({
        where: { id: req.user.id },
        select: { id: true, name: true, email: true, role: true }
    });

    if (!user) {
        return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    res.status(200).json(user);
});

export default router;