import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../src/app.js";

describe("API Centres (/api/centres)", () => {
    let createdId;

    it("GET /api/centres doit retourner la liste (et filtrer par ville)", async () => {
        const resAll = await request(app).get("/api/centres");
        expect(resAll.status).toBe(200);
        expect(Array.isArray(resAll.body)).toBe(true);

        const resVille = await request(app).get("/api/centres?ville=Tunis");
        expect(resVille.status).toBe(200);
        expect(resVille.body.length).toBeGreaterThanOrEqual(1);
    });

    it("GET /api/centres/:id doit gérer 200, 400 et 404", async () => {
        expect((await request(app).get("/api/centres/1")).status).toBe(200);
        expect((await request(app).get("/api/centres/abc")).status).toBe(400);
        expect((await request(app).get("/api/centres/9999")).status).toBe(404);
    });

    it("POST /api/centres doit valider (400) et créer (201)", async () => {
        const resBad = await request(app)
            .post("/api/centres")
            .send({ nom: "" });
        expect(resBad.status).toBe(400);

        const resGood = await request(app)
            .post("/api/centres")
            .send({
                nom: "Centre de Nabeul",
                ville: "Nabeul",
                adresse: "Avenue Habib Thameur",
                telephone: "72222333"
            });
        expect(resGood.status).toBe(201);
        createdId = resGood.body.id;
    });

    it("PUT /api/centres/:id doit gérer 400, 404 et 200", async () => {
        const validBody = {
            nom: "Centre Nabeul Maj",
            ville: "Nabeul",
            adresse: "Corniche",
            telephone: "72444555"
        };

        expect((await request(app).put("/api/centres/abc").send(validBody)).status).toBe(400);
        expect((await request(app).put(`/api/centres/${createdId}`).send({ nom: "" })).status).toBe(400);
        expect((await request(app).put("/api/centres/9999").send(validBody)).status).toBe(404);

        const resOk = await request(app).put(`/api/centres/${createdId}`).send(validBody);
        expect(resOk.status).toBe(200);
        expect(resOk.body.nom).toBe("Centre Nabeul Maj");
    });

    it("PATCH /api/centres/:id doit gérer 400, 404 et 200", async () => {
        expect((await request(app).patch("/api/centres/abc").send({ nom: "A" })).status).toBe(400);
        expect((await request(app).patch("/api/centres/9999").send({ nom: "A" })).status).toBe(404);
        expect((await request(app).patch(`/api/centres/${createdId}`).send({})).status).toBe(400);
        expect((await request(app).patch(`/api/centres/${createdId}`).send({ champInconnu: "x" })).status).toBe(400);
        expect((await request(app).patch(`/api/centres/${createdId}`).send({ nom: "" })).status).toBe(400);

        const resOk = await request(app)
            .patch(`/api/centres/${createdId}`)
            .send({ telephone: "72999000" });
        expect(resOk.status).toBe(200);
        expect(resOk.body.telephone).toBe("72999000");
    });

    it("DELETE /api/centres/:id doit gérer 400, 404 et 204", async () => {
        expect((await request(app).delete("/api/centres/abc")).status).toBe(400);
        expect((await request(app).delete("/api/centres/9999")).status).toBe(404);
        expect((await request(app).delete(`/api/centres/${createdId}`)).status).toBe(204);
    });
});