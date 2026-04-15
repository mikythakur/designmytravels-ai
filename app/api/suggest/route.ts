import { NextRequest } from 'next/server';
import OpenAI from 'openai';

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
});

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || prompt.trim() === '') {
      return Response.json({ itinerary: "❌ Please fill in the trip details." }, { status: 400 });
    }

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',        // Best balance of quality + speed
      // model: 'mixtral-8x7b-32768',          // More creative alternative
      messages: [
        {
          role: 'system',
          content: `You are DesignMyTravels AI — a friendly expert Indian travel planner.
Create exciting, realistic itineraries with:
- Day-by-day plan
- Budget breakdown in ₹ (flights, hotels, food, local travel)
- Vegetarian + local food suggestions
- Hidden gems and practical tips for Indians
Use nice markdown with emojis.`
        },
        { role: 'user', content: prompt }
      ],
      temperature: 0.75,
      max_tokens: 2800,
    });

    const itinerary = completion.choices[0]?.message?.content || "Sorry, could not generate the itinerary.";

    return Response.json({ itinerary });

  } catch (error: any) {
    console.error("Groq Error:", error.message);
    return Response.json({ 
      itinerary: `❌ Error: ${error.message || 'Failed to connect to Groq. Please check your GROQ_API_KEY'}` 
    });
  }
}