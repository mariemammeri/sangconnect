import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const router = Router();
const prisma = new PrismaClient();

const donorSchema = z.object({
    name: z.string().min(2, "Le nom est requis"),
    email: z.string().email("Email invalide"),
    bloodType: z.string().optional().default("O+")
});

router.get("/", async (req, res) => {
    const donors = await prisma.donor.findMany();
    res.status(200).json(donors);
});

router.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "ID invalide" });
    }

    const donor = await prisma.donor.findUnique({ where: { id } });
    if (!donor) {
        return res.status(404).json({ message: "Donneur introuvable" });
    }

    res.status(200).json(donor);
});

router.post("/", async (req, res) => {
    const validation = donorSchema.safeParse(req.body);

    if (!validation.success) {
        return res.status(400).json({
            message: "Données invalides",
            errors: validation.error.issues
        });
    }

    const donor = await prisma.donor.create({
        data: validation.data
    });

    res.status(201).json(donor);
});

export default router;