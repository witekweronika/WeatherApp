
/**
 * @vitest-environment jsdom
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import CitySearch from "../../src/components/CitySearch";

afterEach(() => {
    cleanup();
});

describe("CitySearch", () => {

    it("U05 - should trim city name before searching", () => {
        // Arrange
        const onSearch = vi.fn();
        render(<CitySearch onSearch={onSearch} />);

        const input = screen.getByPlaceholderText("Wpisz miasto...");
        const button = screen.getByRole("button", { name: "Szukaj" });

        // Act
        fireEvent.change(input, {
            target: { value: "  Kraków  " }
        });
        fireEvent.click(button);

        // Assert
        expect(onSearch).toHaveBeenCalledTimes(1);
        expect(onSearch).toHaveBeenCalledWith("Kraków");
    });

    it("U06 - should not search when city name is empty", () => {
        // Arrange
        const onSearch = vi.fn();
        render(<CitySearch onSearch={onSearch} />);

        const input = screen.getByPlaceholderText("Wpisz miasto...");
        const button = screen.getByRole("button", { name: "Szukaj" });

        // Act
        fireEvent.change(input, {
            target: { value: "   " }
        });
        fireEvent.click(button);

        // Assert
        expect(onSearch).not.toHaveBeenCalled();
    });

});
