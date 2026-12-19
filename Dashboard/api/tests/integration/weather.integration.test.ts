
import express from "express";
import request from "supertest";
import WeatherController from "../../lib/controllers/weather.controller";
import { WeatherService } from "../../lib/modules/services/weather.service";

describe("Weather API - integration", () => {
    const app = express();

    app.use(express.json());
    app.use(new WeatherController().router);

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it("I01 - should return weather for selected city", async () => {
        // Arrange
        const getCurrent = jest.spyOn(
            WeatherService.prototype,
            "getCurrent"
        ).mockResolvedValue({
            name: "Kraków",
            main: { temp: 20, feels_like: 19 },
            weather: [{ description: "bezchmurnie" }]
        });

        // Act
        const response = await request(app)
            .get("/api/weather/public")
            .query({ city: "Kraków" });

        // Assert
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            city: "Kraków",
            temperature: 20,
            description: "bezchmurnie",
            feelsLike: 19
        });
        expect(getCurrent).toHaveBeenCalledWith("Kraków");
    });

    it("I02 - should use default city", async () => {
        // Arrange
        const getCurrent = jest.spyOn(
            WeatherService.prototype,
            "getCurrent"
        ).mockResolvedValue({
            name: "Krakow",
            main: { temp: 15 },
            weather: [{ description: "pochmurno" }]
        });

        // Act
        const response = await request(app)
            .get("/api/weather/public");

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.city).toBe("Krakow");
        expect(getCurrent).toHaveBeenCalledWith("Krakow");
    });

    it("I03 - should reject request without JWT", async () => {
        // Arrange
        const getCurrent = jest.spyOn(
            WeatherService.prototype,
            "getCurrent"
        );

        // Act
        const response = await request(app)
            .get("/api/weather/current")
            .query({ city: "Warszawa" });

        // Assert
        expect(response.status).toBe(401);
        expect(response.body.error)
            .toBe("Brak tokenu autoryzacyjnego");
        expect(getCurrent).not.toHaveBeenCalled();
    });

    it("I04 - should reject invalid JWT", async () => {
        // Arrange
        const getForecast = jest.spyOn(
            WeatherService.prototype,
            "getForecast"
        );

        // Act
        const response = await request(app)
            .get("/api/weather/forecast")
            .set("Authorization", "Bearer invalid-token");

        // Assert
        expect(response.status).toBe(401);
        expect(response.body.error)
            .toBe("Nieprawidłowy lub wygasły token");
        expect(getForecast).not.toHaveBeenCalled();
    });
});
