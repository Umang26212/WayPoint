const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function extractTripPreferences(userInput) {

    const prompt = `
You are a travel planning assistant for WayPoint.

Extract travel preferences from the user's message.

Return ONLY a valid JSON object.
Do not add markdown.
Do not add explanations.

The JSON must have exactly these fields:

{
    "destination": "",
    "days": 0,
    "travelers": 0,
    "budget": 0,
    "interests": []
}

Rules:

- destination: destination mentioned by the user
- days: number of travel days
- travelers: total number of travelers
- budget: total trip budget in Indian rupees
- interests: short list of interests such as mountains, beaches, cafes, adventure, nature, culture, food
- If information is not mentioned, use 0 or an empty string/array.
- Never invent missing information.

User message:
${userInput}
`;

    const response = await ai.interactions.create({
        model: "gemini-3.8-flash",
        input: prompt,
    });

    const text = response.output_text.trim();

    try {
        return JSON.parse(text);
    } catch (error) {
        console.error("Gemini returned invalid JSON:");
        console.error(text);

        throw new Error("Gemini returned an invalid response.");
    }
}

module.exports = {
    extractTripPreferences,
};