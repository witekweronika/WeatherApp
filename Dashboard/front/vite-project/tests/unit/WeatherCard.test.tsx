
/**
 * @vitest-environment jsdom
 */

import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import WeatherCard from "../../src/components/WeatherCard";

afterEach(() => {
    cleanup();
});

describe("WeatherCard", () => {

    it("U07 - should display weather information", () => {
        // Arrange
        const weather = {
            city: "Kraków",
            temperature: 21,
            description: "Słonecznie"
        };

        // Act
        render(<WeatherCard {...weather} />);

        // Assert
        expect(screen.getByRole("heading", { name: "Kraków" }))
            .toBeInTheDocument();

        expect(screen.getByText("Temperatura: 21°C"))
            .toBeInTheDocument();

        expect(screen.getByText("Pogoda: Słonecznie"))
            .toBeInTheDocument();
    });

    it("U08 - should display zero humidity", () => {
        // Arrange
        const weather = {
            city: "Warszawa",
            temperature: 15,
            description: "Pochmurno",
            humidity: 0
        };

        // Act
        render(<WeatherCard {...weather} />);

        // Assert
        expect(screen.getByText("Wilgotność: 0%"))
            .toBeInTheDocument();
    });

});
