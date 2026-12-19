
import { describe, it, expect } from "vitest";
import { normalizeCity } from "../../src/utils/normalizeCity";

describe("normalizeCity", () => {

    it("U01 - should remove diacritical marks", () => {
        // Arrange
        const city = " Łódź ";

        // Act
        const result = normalizeCity(city);

        // Assert
        expect(result).toBe("lodz");
    });

    it("U02 - should remove spaces", () => {
        // Arrange
        const city = "Nowy Jork";

        // Act
        const result = normalizeCity(city);

        // Assert
        expect(result).toBe("nowyjork");
    });

});
