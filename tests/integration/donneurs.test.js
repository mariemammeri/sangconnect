import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../src/app.js";

describe("API Donneurs (/api/donneurs)", () => {
    let createdId;

    it("GET /api/donneurs doit retourner la liste (et filtrer par groupeSanguin)", async () => {
        const resAll = await request(app).get("/api/donneurs");
        expect(resAll.status).toBe(200);
        expect(Array.isArray(resAll.body)).toBe(true);

        const resFilter = await request(app).get("/api/donneurs?groupeSanguin=A%2B");
        expect(resFilter.status).toBe(200);
        expect(resFilter.body.length).toBeGreaterThanOrEqual(1);
    });

    it("GET /api/donneurs/:id doit gérer 200, 400 et 404", async () => {
        expect((await request(app).get("/api/donneurs/1")).status).toBe(200);
        expect((await request(app).get("/api/donneurs/abc")).status).toBe(400);
        expect((await request(app).get("/api/donneurs/9999")).status).toBe(404);
    });

    it("POST /api/donneurs doit valider (400) et créer (201)", async () => {
        const resBad = await request(app)
            .post("/api/donneurs")
            .send({ nom: "", prenom: "Ali", groupeSanguin: "Z+" });
        expect(resBad.status).toBe(400);

        const resGood = await request(app)
            .post("/api/donneurs")
            .send({ nom: "Haddad", prenom: "Lina", groupeSanguin: "O-" });
        expect(resGood.status).toBe(201);
        createdId = resGood.body.id;
    });

    it("PUT /api/donneurs/:id doit gérer 400, 404 et 200", async () => {
        const validBody = { nom: "Haddad", prenom: "Ines", groupeSanguin: "B+" };

        expect((await request(app).put("/api/donneurs/abc").send(validBody)).status).toBe(400);
        expect((await request(app).put(`/api/donneurs/${createdId}`).send({ nom: "" })).status).toBe(400);
        expect((await request(app).put("/api/donneurs/9999").send(validBody)).status).toBe(404);

        const resOk = await request(app).put(`/api/donneurs/${createdId}`).send(validBody);
        expect(resOk.status).toBe(200);
        expect(resOk.body.prenom).toBe("Ines");
    });

    it("PATCH /api/donneurs/:id doit gérer 400, 404 et 200", async () => {
        expect((await request(app).patch("/api/donneurs/abc").send({ nom: "A" })).status).toBe(400);
        expect((await request(app).patch("/api/donneurs/9999").send({ nom: "A" })).status).toBe(404);
        expect((await request(app).patch(`/api/donneurs/${createdId}`).send({})).status).toBe(400);
        expect((await request(app).patch(`/api/donneurs/${createdId}`).send({ inconnu: "x" })).status).toBe(400);
        expect((await request(app).patch(`/api/donneurs/${createdId}`).send({ groupeSanguin: "ZZ" })).status).toBe(400);

        const resOk = await request(app)
            .patch(`/api/donneurs/${createdId}`)
            .send({ groupeSanguin: "AB+" });
        expect(resOk.status).toBe(200);
        expect(resOk.body.groupeSanguin).toBe("AB+");
    });

    it("DELETE /api/donneurs/:id doit gérer 400, 404 et 204", async () => {
        expect((await request(app).delete("/api/donneurs/abc")).status).toBe(400);
        expect((await request(app).delete("/api/donneurs/9999")).status).toBe(404);
        expect((await request(app).delete(`/api/donneurs/${createdId}`)).status).toBe(204);
    });
});