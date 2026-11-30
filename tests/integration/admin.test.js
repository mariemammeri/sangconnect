import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import app from "../../src/app.js";
import { prisma, cleanDatabase } from "../helpers/database.js";
import { generateToken } from "../helpers/tokens.js";

describe("Autorisations ADMIN", () => {
    beforeEach(async () => {
        await cleanDatabase();
    });

    afterAll(async () => {
        await prisma.$disconnect();
    });

    it("doit refuser l'accès à un agent non administrateur (403)", async () => {
        const token = generateToken({ id: 2, role: "AGENT_CENTRE" });

        const response = await request(app)
            .get("/api/admin/users")
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(403);
    });

    it("doit autoriser l'accès à un administrateur (200)", async () => {
        const token = generateToken({ id: 1, role: "ADMIN" });

        const response = await request(app)
            .get("/api/admin/users")
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });
});