import { describe, it, expect } from "vitest";
import { isAdult } from "../../src/utils/age.js";

describe("Fonction isAdult", () => {
    it("doit retourner true pour un âge de 18 ans", () => {
        expect(isAdult(18)).toBe(true);
    });

    it("doit retourner true pour un âge supérieur à 18", () => {
        expect(isAdult(25)).toBe(true);
    });

    it("doit retourner false pour un âge inférieur à 18", () => {
        expect(isAdult(16)).toBe(false);
    });
});