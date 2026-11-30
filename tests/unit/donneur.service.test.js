import { describe, it, expect } from "vitest";
import {
    getAll,
    getById,
    create,
    update,
    patch,
    remove
} from "../../src/services/donneur.service.js";

describe("Service donneur.service.js", () => {
    let createdId;

    it("getAll() doit retourner tous les donneurs", () => {
        const list = getAll();
        expect(Array.isArray(list)).toBe(true);
        expect(list.length).toBeGreaterThanOrEqual(3);
    });

    it("getAll('A+') doit filtrer par groupe sanguin", () => {
        const list = getAll("A+");
        expect(list.length).toBeGreaterThanOrEqual(1);
        expect(list.every(d => d.groupeSanguin === "A+")).toBe(true);
    });

    it("getById() doit retourner le donneur correspondant ou undefined", () => {
        const donneur = getById(1);
        expect(donneur).toHaveProperty("nom", "Ben Ali");
        expect(getById(9999)).toBeUndefined();
    });

    it("create() doit ajouter un nouveau donneur", () => {
        const created = create({
            nom: "Khelifi",
            prenom: "Nour",
            groupeSanguin: "AB+"
        });
        createdId = created.id;

        expect(created).toHaveProperty("id");
        expect(created.nom).toBe("Khelifi");
    });

    it("update() doit modifier un donneur existant ou retourner null", () => {
        const updated = update(createdId, {
            nom: "Khelifi",
            prenom: "Nourhene",
            groupeSanguin: "O-"
        });
        expect(updated.prenom).toBe("Nourhene");
        expect(updated.groupeSanguin).toBe("O-");
        expect(update(9999, { nom: "X" })).toBeNull();
    });

    it("patch() doit modifier partiellement un donneur ou retourner null", () => {
        const patched = patch(createdId, { groupeSanguin: "A-" });
        expect(patched.groupeSanguin).toBe("A-");
        expect(patch(9999, { groupeSanguin: "A-" })).toBeNull();
    });

    it("remove() doit supprimer un donneur existant ou retourner false", () => {
        expect(remove(createdId)).toBe(true);
        expect(remove(9999)).toBe(false);
    });
});