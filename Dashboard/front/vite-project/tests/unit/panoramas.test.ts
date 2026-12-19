
import { describe, it, expect } from "vitest";
import { getPanorama } from "../../src/config/panoramas";
import { normalizeCity } from "../../src/utils/normalizeCity";

describe("getPanorama", () => {

    it("U03 - should return light panorama for Buenos Aires", () => {
        // Arrange
        const city = normalizeCity("Buenos Aires");
        const mode = "light";

        // Act
        const result = getPanorama(city, mode);

        // Assert
        expect(result).toBe("/panoramas/buenos_aires.png");
    });

    it("U04 - should return dark panorama for Sao Paulo", () => {
        // Arrange
        const city = normalizeCity("São Paulo");
        const mode = "dark";

        // Act
        const result = getPanorama(city, mode);

        // Assert
        expect(result).toBe("/panoramas/sao_paulo_dark.png");
    });

});
