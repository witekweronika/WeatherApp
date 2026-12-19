
import React, { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { getConfig, updateConfig } from "../api/configApi";
import type { ThemeMode } from "../api/configApi";

const STORAGE_KEY = "bgMode";
const EVENT_NAME = "bgmode:changed";

function setBgMode(mode: ThemeMode): void {
    localStorage.setItem(STORAGE_KEY, mode);

    window.dispatchEvent(
        new CustomEvent<ThemeMode>(EVENT_NAME, {
            detail: mode
        })
    );
}

function readBgMode(): ThemeMode {
    const storedMode = localStorage.getItem(STORAGE_KEY);

    return storedMode === "dark" || storedMode === "light"
        ? storedMode
        : "light";
}

const ThemeToggleButton: React.FC = () => {
    const { user } = useAuth();

    const isAdmin = user?.role === "admin";

    const [theme, setTheme] = useState<ThemeMode>(
        () => readBgMode()
    );

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isAdmin) return;

        (async () => {
            try {
                const config = await getConfig();
                const currentTheme = config.theme ?? "light";

                setTheme(currentTheme);
                setBgMode(currentTheme);
            } catch (error) {
                const fallbackTheme = readBgMode();

                setTheme(fallbackTheme);
                setBgMode(fallbackTheme);

                console.error(error);
            }
        })();
    }, [isAdmin]);

    const toggle = async () => {
        const nextTheme: ThemeMode =
            theme === "dark" ? "light" : "dark";

        setLoading(true);

        try {
            const config = await updateConfig({
                theme: nextTheme
            });

            const savedTheme = config.theme ?? nextTheme;

            setTheme(savedTheme);
            setBgMode(savedTheme);
        } catch (error) {
            console.error(error);

            setTheme(nextTheme);
            setBgMode(nextTheme);
        } finally {
            setLoading(false);
        }
    };

    if (!isAdmin) return null;

    return (
        <button
            className="navbar__pillBtn themeBtn"
            onClick={toggle}
            disabled={loading}
            title="Admin: przełącz wariant panoramy (normalna / przyciemniona)"
        >
            {loading
                ? "..."
                : theme === "dark"
                    ? "Light mode"
                    : "Dark mode"}
        </button>
    );
};

export default ThemeToggleButton;
