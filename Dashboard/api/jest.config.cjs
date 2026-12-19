
module.exports = {
    testEnvironment: "node",
    testMatch: [
        "<rootDir>/tests/unit/**/*.test.ts",
        "<rootDir>/tests/integration/**/*.test.ts"
    ],
    setupFiles: [
        "<rootDir>/tests/setup-env.cjs"
    ],
    transform: {
        "^.+\\.ts$": [
            "ts-jest",
            {
                tsconfig: "<rootDir>/tsconfig.test.json"
            }
        ]
    }
};
