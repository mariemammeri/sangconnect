import { describe, it, expect } from "vitest";
import {
    getAll,
    getById,
    create,
    update,
    patch,
    remove
} from "../../src/services/centre.service.js";

describe("Service centre.service.js", () => {
    let createdId;

    it("getAll() doit retourner tous les centres", () => {
        const list = getAll();
        expect(Array.isArray(list)).toBe(true);
        expect(list.length).toBeGreaterThanOrEqual(3);
    });

    it("getAll('tunis') doit filtrer par ville sans tenir compte de la casse", () => {
        const list = getAll("tunis");
        expect(list.length).toBeGreaterThanOrEqual(1);
        expect(list[0].ville.toLowerCase()).toBe("tunis");
    });

    it("getById() doit retourner le centre ou undefined", () => {
        expect(getById(1)).toHaveProperty("ville", "Tunis");
        expect(getById(9999)).toBeUndefined();
    });

    it("create() doit ajouter un centre", () => {
        const created = create({
            nom: "Centre de Bizerte",
            ville: "Bizerte",
            adresse: "Centre ville",
            telephone: "72000111"
        });
        createdId = created.id;

        expect(created).toHaveProperty("id");
        expect(created.ville).toBe("Bizerte");
    });

    it("update() doit modifier un centre ou retourner null", () => {
        const updated = update(createdId, {
            nom: "Centre Bizerte Modifié",
            ville: "Bizerte",
            adresse: "Port",
            telephone: "72999888"
        });
        expect(updated.nom).toBe("Centre Bizerte Modifié");
        expect(update(9999, { nom: "X" })).toBeNull();
    });

    it("patch() doit modifier partiellement un centre ou retourner null", () => {
        const patched = patch(createdId, { telephone: "72123456" });
        expect(patched.telephone).toBe("72123456");
        expect(patch(9999, { telephone: "70000000" })).toBeNull();
    });

    it("remove() doit supprimer un centre ou retourner false", () => {
        expect(remove(createdId)).toBe(true);
        expect(remove(9999)).toBe(false);
    });
});