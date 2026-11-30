import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../src/app.js";

describe("Routes générales de l'API", () => {
    it("GET / doit retourner le message de bienvenue (200)", async () => {
        const res = await request(app).get("/");
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("message");
    });

    it("GET /api/health doit retourner status OK (200)", async () => {
        const res = await request(app).get("/api/health");
        expect(res.status).toBe(200);
        expect(res.body.status).toBe("OK");
    });

    it("doit retourner 404 pour une route inexistante", async () => {
        const res = await request(app).get("/api/nimporte-quoi");
        expect(res.status).toBe(404);
    });
});