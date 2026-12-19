

import jwt from "jsonwebtoken";
import { config } from "../../lib/config";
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


    it("I05 - should return full weather data with valid JWT", async () => {
        // Arrange
        const token = jwt.sign(
            { userId: "test-user", email: "test@example.com", role: "user" },
            config.JwtSecret,
            { expiresIn: "1h" }
        );

        const getCurrent = jest.spyOn(
            WeatherService.prototype,
            "getCurrent"
        ).mockResolvedValue({
            name: "Kraków",
            main: {
                temp: 20,
                feels_like: 19,
                humidity: 65,
                pressure: 1015
            },
            weather: [{ description: "słonecznie" }],
            sys: { sunrise: 1000, sunset: 2000 },
            wind: { speed: 4, deg: 180 },
            clouds: { all: 10 },
            visibility: 10000
        });

        // Act
        const response = await request(app)
            .get("/api/weather/current")
            .query({ city: "Kraków" })
            .set("Authorization", `Bearer ${token}`);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            city: "Kraków",
            temperature: 20,
            description: "słonecznie",
            feelsLike: 19,
            sunrise: 1000,
            sunset: 2000,
            windSpeed: 4,
            windDirection: 180,
            cloudiness: 10,
            visibility: 10000,
            humidity: 65,
            pressure: 1015,
            airPollution: null
        });
        expect(getCurrent).toHaveBeenCalledWith("Kraków");
    });

    it("I06 - should return forecast with valid JWT", async () => {
        // Arrange
        const token = jwt.sign(
            { userId: "test-user", email: "test@example.com", role: "user" },
            config.JwtSecret,
            { expiresIn: "1h" }
        );

        const forecast = {
            city: { name: "Warszawa" },
            list: [
                { dt: 1000, main: { temp: 15 } },
                { dt: 11800, main: { temp: 18 } }
            ]
        };

        const getForecast = jest.spyOn(
            WeatherService.prototype,
            "getForecast"
        ).mockResolvedValue(forecast);

        // Act
        const response = await request(app)
            .get("/api/weather/forecast")
            .query({ city: "Warszawa" })
            .set("Authorization", `Bearer ${token}`);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body).toEqual(forecast);
        expect(getForecast).toHaveBeenCalledWith("Warszawa");
    });

    it("I07 - should return hourly forecast with valid JWT", async () => {
        // Arrange
        const token = jwt.sign(
            { userId: "test-user", email: "test@example.com", role: "user" },
            config.JwtSecret,
            { expiresIn: "1h" }
        );

        const hourlyData = {
            city: "Warszawa",
            hourly: [
                { dt: 1000, time: "10:00", temperature: 15 },
                { dt: 4600, time: "11:00", temperature: 16 }
            ]
        };

        const getHourly24 = jest.spyOn(
            WeatherService.prototype,
            "getHourly24"
        ).mockResolvedValue(hourlyData);

        // Act
        const response = await request(app)
            .get("/api/weather/hourly")
            .set("Authorization", `Bearer ${token}`);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body).toEqual(hourlyData);
        expect(getHourly24).toHaveBeenCalledWith("Warszawa");
    });

    it("I08 - should reject expired JWT", async () => {
        // Arrange
        const expiredToken = jwt.sign(
            { userId: "test-user", email: "test@example.com", role: "user" },
            config.JwtSecret,
            { expiresIn: -10 }
        );

        const getCurrent = jest.spyOn(
            WeatherService.prototype,
            "getCurrent"
        );

        // Act
        const response = await request(app)
            .get("/api/weather/current")
            .set("Authorization", `Bearer ${expiredToken}`);

        // Assert
        expect(response.status).toBe(401);
        expect(response.body.error)
            .toBe("Nieprawidłowy lub wygasły token");
        expect(getCurrent).not.toHaveBeenCalled();
    });

    it("I09 - should return server error when weather provider fails", async () => {
        // Arrange
        jest.spyOn(console, "error").mockImplementation(() => {});

        const getCurrent = jest.spyOn(
            WeatherService.prototype,
            "getCurrent"
        ).mockRejectedValue(new Error("Weather provider unavailable"));

        // Act
        const response = await request(app)
            .get("/api/weather/public")
            .query({ city: "Kraków" });

        // Assert
        expect(response.status).toBe(500);
        expect(getCurrent).toHaveBeenCalledWith("Kraków");
    });

    it("I10 - should preserve zero temperature values", async () => {
        // Arrange
        const getCurrent = jest.spyOn(
            WeatherService.prototype,
            "getCurrent"
        ).mockResolvedValue({
            name: "Gdańsk",
            main: { temp: 0, feels_like: 0 },
            weather: [{ description: "śnieg" }]
        });

        // Act
        const response = await request(app)
            .get("/api/weather/public")
            .query({ city: "Gdańsk" });

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.temperature).toBe(0);
        expect(response.body.feelsLike).toBe(0);
        expect(getCurrent).toHaveBeenCalledWith("Gdańsk");
    });

});
