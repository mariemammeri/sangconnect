import { describe, it, expect } from "vitest";
import { addition, multiplication, soustraction } from "../../src/utils/math.js";
import { formatCentreName } from "../../src/utils/format.js";

describe("Fonctions utilitaires math.js", () => {
    it("addition doit additionner deux nombres", () => {
        expect(addition(2, 3)).toBe(5);
    });

    it("multiplication doit multiplier deux nombres", () => {
        expect(multiplication(4, 5)).toBe(20);
    });

    it("soustraction doit soustraire deux nombres", () => {
        expect(soustraction(10, 4)).toBe(6);
    });
});

describe("Fonction utilitaire format.js", () => {
    it("formatCentreName doit formater le nom et la ville", () => {
        expect(formatCentreName("CNTS", "Tunis")).toBe("CNTS - Tunis");
    });
});