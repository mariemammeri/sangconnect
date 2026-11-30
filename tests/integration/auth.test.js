import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import app from "../../src/app.js";
import { prisma, cleanDatabase } from "../helpers/database.js";
import { generateToken } from "../helpers/tokens.js";

describe("Authentification JWT", () => {
    beforeEach(async () => {
        await cleanDatabase();
    });

    afterAll(async () => {
        await prisma.$disconnect();
    });

    it("doit refuser l'accès sans token", async () => {
        const response = await request(app).get("/api/users/me");
        expect([401, 403]).toContain(response.status);
    });

    it("doit refuser un token invalide", async () => {
        const response = await request(app)
            .get("/api/users/me")
            .set("Authorization", "Bearer faux-token");

        expect([401, 403]).toContain(response.status);
    });

    it("doit autoriser l'accès avec un token valide", async () => {
        const user = await prisma.user.create({
            data: {
                name: "Sarra",
                email: "sarra@sangconnect.tn",
                password: "hashedpassword",
                role: "AGENT_CENTRE"
            }
        });

        const token = generateToken({ id: user.id, role: user.role });

        const response = await request(app)
            .get("/api/users/me")
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.email).toBe("sarra@sangconnect.tn");
    });
    it("doit retourner 404 si l'utilisateur du token n'existe pas en base", async () => {
        const token = generateToken({ id: 999999, role: "AGENT_CENTRE" });

        const response = await request(app)
            .get("/api/users/me")
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(404);
    });
});