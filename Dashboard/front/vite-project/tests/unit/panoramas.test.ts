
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

    it("U13 - should return default panorama for unknown city in light mode", () => {
        // Arrange
        const city = normalizeCity("Nieznane Miasto");
        const mode = "light";

        // Act
        const result = getPanorama(city, mode);

        // Assert
        expect(result).toBe("/panoramas/chmury.png");
    });

    it("U14 - should return default panorama for unknown city in dark mode", () => {
        // Arrange
        const city = normalizeCity("Nieznane Miasto");
        const mode = "dark";

        // Act
        const result = getPanorama(city, mode);

        // Assert
        expect(result).toBe("/panoramas/chmury_dark.png");
    });

});
