require("dotenv").config();

const { extractTripPreferences } = require("./services/geminiService");

async function test() {
    try {
        console.log("Sending trip request to Gemini...");

        const userInput =
            "I want to spend 5 days in Manali with two friends. " +
            "Our total budget is 20000 rupees. " +
            "We love mountains, cafes and adventure.";

        const preferences = await extractTripPreferences(userInput);

        console.log("\nGemini extracted preferences:");
        console.log(preferences);

    } catch (error) {
        console.error("\nGemini test failed:");
        console.error(error.message);
    }
}

test();