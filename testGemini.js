require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function testGemini() {
    try {
        const response = await ai.interactions.create({
            model: "gemini-3.8-flash",
            input: "Reply with: WayPoint Gemini connection successful!",
        });

        console.log("Gemini response:");
        console.log(response.output_text);
    } catch (error) {
        console.error("Gemini test failed:", error.message);
    }
}

testGemini();