import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import app from "../../src/app.js";
import { prisma, cleanDatabase } from "../helpers/database.js";

describe("API Donors", () => {
    beforeEach(async () => {
        await cleanDatabase();
    });

    afterAll(async () => {
        await prisma.$disconnect();
    });

    it("GET /api/donors doit retourner une liste de donneurs", async () => {
        const response = await request(app).get("/api/donors");

        expect(response.status).toBe(200);
        expect(response.headers["content-type"]).toMatch(/application\/json/);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it("POST /api/donors doit créer un donneur valide (201)", async () => {
        const response = await request(app)
            .post("/api/donors")
            .send({
                name: "Amine Ben Ali",
                email: "amine@sangconnect.tn",
                bloodType: "O+"
            });

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty("id");
    });

    it("POST /api/donors doit rejeter un donneur avec des données invalides (400)", async () => {
        const response = await request(app)
            .post("/api/donors")
            .send({
                name: "",
                email: "adresse-invalide"
            });

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("message");
    });

    it("GET /api/donors/:id doit retourner 404 pour un donneur inexistant", async () => {
        const response = await request(app).get("/api/donors/999999");

        expect(response.status).toBe(404);
    });

    it("GET /api/donors/:id doit retourner 400 si l'ID n'est pas un nombre", async () => {
        const response = await request(app).get("/api/donors/abc");

        expect(response.status).toBe(400);
    });

    it("GET /api/donors/:id doit retourner le donneur existant (200)", async () => {
        const created = await prisma.donor.create({
            data: {
                name: "Yassine",
                email: "yassine@sangconnect.tn",
                bloodType: "A+"
            }
        });

        const response = await request(app).get(`/api/donors/${created.id}`);

        expect(response.status).toBe(200);
        expect(response.body.email).toBe("yassine@sangconnect.tn");
    });
});