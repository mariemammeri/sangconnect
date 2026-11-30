
import express from "express";

import {
    getAll,
    getById,
    create,
    update,
    patch,
    remove
} from "../controllers/donneur.controller.js";

const router = express.Router();

// GET

/**
 * @swagger
 * /api/donneurs:
 *   get:
 *     summary: Récupérer tous les donneurs
 *     tags: [Donneurs]
 *     responses:
 *       200:
 *         description: Liste des donneurs récupérée avec succès
 *       500:
 *         description: Erreur serveur
 */
router.get("/", getAll);

router.get("/", getAll);
router.get("/:id", getById);

// POST
router.post("/", create);

// POST
router.post("/", create);

// PUT
router.put("/:id", update);

// PATCH
router.patch("/:id", patch);

// DELETE
router.delete("/:id", remove);

export default router;
