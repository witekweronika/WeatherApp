
import { WeatherService } from "../../lib/modules/services/weather.service";

describe("WeatherService - getHourly24", () => {
    const baseTime = Date.UTC(2026, 11, 19) / 1000;

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it("U09 - should generate 24 hourly points", async () => {
        // Arrange
        const service = new WeatherService();

        const forecast = {
            city: { name: "Warszawa", timezone: 0 },
            list: Array.from({ length: 9 }, (_, i) => ({
                dt: baseTime + i * 10800,
                main: { temp: 10 + i * 3 }
            }))
        };

        jest.spyOn(service, "getForecast")
            .mockResolvedValue(forecast);

        // Act
        const result = await service.getHourly24("Warszawa");

        // Assert
        expect(result.city).toBe("Warszawa");
        expect(result.hourly).toHaveLength(24);
    });

    it("U10 - should interpolate temperature", async () => {
        // Arrange
        const service = new WeatherService();

        jest.spyOn(service, "getForecast").mockResolvedValue({
            city: { name: "Kraków", timezone: 0 },
            list: [
                { dt: baseTime, main: { temp: 10 } },
                { dt: baseTime + 10800, main: { temp: 16 } }
            ]
        });

        // Act
        const result = await service.getHourly24("Kraków");

        // Assert
        expect(result.hourly.map(point => point.temperature))
            .toEqual([10, 12, 14]);
    });

    it("U11 - should apply city timezone offset", async () => {
        // Arrange
        const service = new WeatherService();

        jest.spyOn(service, "getForecast").mockResolvedValue({
            city: { name: "Warszawa", timezone: 3600 },
            list: [
                { dt: baseTime, main: { temp: 10 } },
                { dt: baseTime + 10800, main: { temp: 13 } }
            ]
        });

        // Act
        const result = await service.getHourly24("Warszawa");

        // Assert
        expect(result.hourly[0].time).toBe("01:00");
    });

    it("U12 - should return empty hourly data for insufficient forecast", async () => {
        // Arrange
        const service = new WeatherService();

        jest.spyOn(service, "getForecast").mockResolvedValue({
            city: { name: "Warszawa", timezone: 0 },
            list: [
                { dt: baseTime, main: { temp: 10 } }
            ]
        });

        // Act
        const result = await service.getHourly24("Warszawa");

        // Assert
        expect(result.hourly).toEqual([]);
    });
});