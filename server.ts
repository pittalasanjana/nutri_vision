import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limit for photo base64 uploads
app.use(express.json({ limit: "25mb" }));

// Initialize Gemini Client Lazily / Safe Check
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured. Please set it in Settings > Secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// --------------------------------------------------------------------------
// 1. Food Photo & Nutrition Analysis API
// --------------------------------------------------------------------------
app.post("/api/analyze-food", async (req, res) => {
  try {
    const { imageBase64, notes, mealCategory } = req.body;

    if (!imageBase64 && !notes) {
      return res.status(400).json({ error: "Image or food description is required." });
    }

    const ai = getGeminiClient();

    const promptText = `
You are an expert AI Clinical Nutritionist, Dietitian, and Food Scientist.
Analyze the provided food photo or description (${notes ? `Notes: "${notes}"` : "Image provided"}) for meal category "${mealCategory || "meal"}".

Provide an accurate, evidence-based nutritional breakdown. You MUST include:
1. Dish Name & Portion Estimate
2. Calories & Macro Breakdown (Protein, Carbs, Fat, Fiber, Sugar, Sodium in mg, Water in ml)
3. Key Micronutrients & Vitamins (3-6 key vitamins/minerals with estimated % Daily Value)
4. Health Score (1 to 10 scale)
5. Glycemic Impact ("Low", "Medium", or "High") and Processing Level ("Whole Food", "Minimally Processed", "Processed", "Ultra-Processed")
6. Key Health Benefits (4-5 distinct nutritional benefits)
7. Pros (3-4 specific performance/health pros e.g., muscle recovery, satiety, brain health)
8. Important Clauses & Cons (3-5 important cautions or warnings e.g., high sodium warning, potential glycemic spike, high saturated fat, potential allergens like gluten/dairy/nuts, digestion caveats)
9. Actionable Health Tip for optimizing this meal.

Return strict JSON conforming to the requested schema.
`;

    const contentsParts: any[] = [];

    if (imageBase64) {
      // Clean base64 string
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      contentsParts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: cleanBase64,
        },
      });
    }

    contentsParts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts: contentsParts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dishName: { type: Type.STRING },
            portionEstimate: { type: Type.STRING },
            confidenceScore: { type: Type.INTEGER },
            calories: { type: Type.INTEGER },
            macros: {
              type: Type.OBJECT,
              properties: {
                proteinGrams: { type: Type.NUMBER },
                carbsGrams: { type: Type.NUMBER },
                fatGrams: { type: Type.NUMBER },
                fiberGrams: { type: Type.NUMBER },
                sugarGrams: { type: Type.NUMBER },
                sodiumMg: { type: Type.NUMBER },
                waterMl: { type: Type.NUMBER },
              },
              required: ["proteinGrams", "carbsGrams", "fatGrams", "fiberGrams", "sugarGrams", "sodiumMg", "waterMl"],
            },
            micronutrients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  amount: { type: Type.STRING },
                  percentDV: { type: Type.NUMBER },
                },
                required: ["name", "amount", "percentDV"],
              },
            },
            healthScore: { type: Type.INTEGER },
            glycemicImpact: { type: Type.STRING },
            processingLevel: { type: Type.STRING },
            benefits: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            pros: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            clausesAndCons: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            healthTip: { type: Type.STRING },
          },
          required: [
            "dishName",
            "portionEstimate",
            "confidenceScore",
            "calories",
            "macros",
            "micronutrients",
            "healthScore",
            "glycemicImpact",
            "processingLevel",
            "benefits",
            "pros",
            "clausesAndCons",
            "healthTip",
          ],
        },
      },
    });

    const resultText = response.text || "{}";
    const data = JSON.parse(resultText);
    return res.json({ success: true, analysis: data });
  } catch (error: any) {
    console.error("Error in /api/analyze-food:", error);
    return res.status(500).json({ error: error.message || "Failed to analyze food." });
  }
});

// --------------------------------------------------------------------------
// 2. AI Health & Nutrition Coach Chat API
// --------------------------------------------------------------------------
app.post("/api/coach-chat", async (req, res) => {
  try {
    const { message, history, userProfile, todaySummary } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `
You are NutriCoach AI, a warm, motivating, highly knowledgeable, and science-backed AI Health & Nutrition Coach.
You assist users with:
- Calories & Macro management
- Understanding food nutrition, benefits, pros, and health clauses/warnings
- Personalized advice based on their profile (Goal: ${userProfile?.goal || "health"}, Diet: ${userProfile?.dietType || "balanced"}, Calorie Goal: ${userProfile?.dailyCalorieGoal || 2000} kcal)
- Today's current stats: Consumed ${todaySummary?.caloriesConsumed || 0} kcal / Goal ${todaySummary?.caloriesGoal || 2000} kcal, Steps: ${todaySummary?.stepsCount || 0} / ${userProfile?.dailyStepGoal || 10000}.
- Practical workout recommendations, recovery, hydration, and habit building.

Tone: Encouraging, supportive, clear, actionable, concise, and structured. Use bullet points or short paragraphs. Always mention relevant benefits and clauses/cons when discussing specific foods!

Provide 3 quick suggested follow-up questions or action chips for the user.
`;

    const chatContext = (history || [])
      .slice(-6)
      .map((h: any) => `${h.sender === "user" ? "User" : "Coach"}: ${h.text}`)
      .join("\n");

    const promptText = `
Previous Conversation Context:
${chatContext}

User Query: "${message}"

Respond concisely and supportively with actionable advice. Include 3 short follow-up prompt chips for the user.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            quickActions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["text", "quickActions"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return res.json({ success: true, response: result });
  } catch (error: any) {
    console.error("Error in /api/coach-chat:", error);
    return res.status(500).json({ error: error.message || "Failed to contact coach." });
  }
});

// --------------------------------------------------------------------------
// 3. Personalized 7-Day Diet Plan Generator
// --------------------------------------------------------------------------
app.post("/api/generate-diet-plan", async (req, res) => {
  try {
    const { userProfile } = req.body;
    const ai = getGeminiClient();

    const prompt = `
Create a comprehensive, personalized 7-Day Diet Plan for a user with the following profile:
- Goal: ${userProfile?.goal || "weight_loss"}
- Diet Type: ${userProfile?.dietType || "balanced"}
- Preferred Country Cuisine / Regional Diet: ${userProfile?.countryDietPreference || "Global Traditional Healthy Meals"}
- Target Daily Calories: ${userProfile?.dailyCalorieGoal || 2000} kcal
- Target Protein: ${userProfile?.proteinGoalGrams || 120}g, Carbs: ${userProfile?.carbsGoalGrams || 200}g, Fat: ${userProfile?.fatGoalGrams || 65}g
- Restrictions/Allergies: ${userProfile?.allergiesOrRestrictions?.join(", ") || "None"}

Generate 7 days (Day 1 to Day 7) of detailed meal plans tailored to their selected country cuisine preference.
Each day MUST include authentic, healthy traditional meals for:
- Breakfast, Lunch, Dinner, Snack
- Exact title, description, estimated calories, protein, carbs, fat
- Key health benefits for that meal
- Pros for their goal
- Clauses & Watchouts (e.g. watch for sodium, ensure adequate hydration, gluten warning if applicable)

Return JSON adhering to the schema.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING },
            weeklyDays: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayName: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  dailyTotalCalories: { type: Type.INTEGER },
                  meals: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        category: { type: Type.STRING },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        estimatedCalories: { type: Type.INTEGER },
                        proteinGrams: { type: Type.NUMBER },
                        carbsGrams: { type: Type.NUMBER },
                        fatGrams: { type: Type.NUMBER },
                        healthBenefits: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                        },
                        pros: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                        },
                        clausesAndWatchouts: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                        },
                      },
                      required: [
                        "category",
                        "title",
                        "description",
                        "estimatedCalories",
                        "proteinGrams",
                        "carbsGrams",
                        "fatGrams",
                        "healthBenefits",
                        "pros",
                        "clausesAndWatchouts",
                      ],
                    },
                  },
                },
                required: ["dayName", "focus", "dailyTotalCalories", "meals"],
              },
            },
          },
          required: ["overview", "weeklyDays"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return res.json({ success: true, dietPlan: result });
  } catch (error: any) {
    console.error("Error in /api/generate-diet-plan:", error);
    return res.status(500).json({ error: error.message || "Failed to generate diet plan." });
  }
});

// --------------------------------------------------------------------------
// 4. Personalized 7-Day Workout Plan Generator
// --------------------------------------------------------------------------
app.post("/api/generate-workout-plan", async (req, res) => {
  try {
    const { userProfile } = req.body;
    const ai = getGeminiClient();

    const prompt = `
Create a science-based 7-Day Workout Plan tailored to:
- Fitness Goal: ${userProfile?.goal || "muscle_gain"}
- Activity Level: ${userProfile?.activityLevel || "moderately_active"}
- Weight: ${userProfile?.weightKg || 70} kg, Height: ${userProfile?.heightCm || 175} cm

Include a balanced mix of training days and active recovery/rest days across 7 days.
For workout days, include:
- Focus Area (e.g., Upper Body Hypertrophy, HIIT Cardio Core, Lower Body Strength, Active Recovery Yoga)
- Warmup duration in minutes
- 4-6 specific exercises with Sets x Reps or Duration, Target Muscle Group, Estimated Calorie Burn, and Crucial Form Tips
- Cooldown duration in minutes
- Total estimated calorie burn for the session

Return JSON adhering to schema.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING },
            weeklyDays: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayName: { type: Type.STRING },
                  focusArea: { type: Type.STRING },
                  warmupMinutes: { type: Type.INTEGER },
                  cooldownMinutes: { type: Type.INTEGER },
                  totalEstimatedBurn: { type: Type.INTEGER },
                  restDayNote: { type: Type.STRING },
                  exercises: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        setsRepsOrDuration: { type: Type.STRING },
                        targetMuscles: { type: Type.STRING },
                        estimatedBurnCalories: { type: Type.INTEGER },
                        formTips: { type: Type.STRING },
                      },
                      required: [
                        "name",
                        "setsRepsOrDuration",
                        "targetMuscles",
                        "estimatedBurnCalories",
                        "formTips",
                      ],
                    },
                  },
                },
                required: ["dayName", "focusArea", "warmupMinutes", "cooldownMinutes", "totalEstimatedBurn", "exercises"],
              },
            },
          },
          required: ["overview", "weeklyDays"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return res.json({ success: true, workoutPlan: result });
  } catch (error: any) {
    console.error("Error in /api/generate-workout-plan:", error);
    return res.status(500).json({ error: error.message || "Failed to generate workout plan." });
  }
});

// --------------------------------------------------------------------------
// 5. Food Nutrition Encyclopedia Search API
// --------------------------------------------------------------------------
app.post("/api/food-search", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Search query is required." });
    }

    const ai = getGeminiClient();

    const prompt = `
Provide an in-depth nutritional profile, key health benefits, pros, clauses, and micronutrient breakdown for "${query}" (per standard 100g serving or typical portion).
Detail:
- Dish name / Food item
- Serving size
- Calories, Protein, Carbs, Fat, Fiber, Sugar, Sodium, Water
- 4-5 Micronutrients with % Daily Value
- 5 Health Benefits
- 4 Goal Pros
- 4 Health Clauses & Cons (e.g. high glycemic load, sodium levels, saturated fats, allergy notices, processing notes)
- Health Score (1-10)
- Glycemic Impact ("Low", "Medium", "High")
- Processing level

Return JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dishName: { type: Type.STRING },
            portionEstimate: { type: Type.STRING },
            confidenceScore: { type: Type.INTEGER },
            calories: { type: Type.INTEGER },
            macros: {
              type: Type.OBJECT,
              properties: {
                proteinGrams: { type: Type.NUMBER },
                carbsGrams: { type: Type.NUMBER },
                fatGrams: { type: Type.NUMBER },
                fiberGrams: { type: Type.NUMBER },
                sugarGrams: { type: Type.NUMBER },
                sodiumMg: { type: Type.NUMBER },
                waterMl: { type: Type.NUMBER },
              },
              required: ["proteinGrams", "carbsGrams", "fatGrams", "fiberGrams", "sugarGrams", "sodiumMg", "waterMl"],
            },
            micronutrients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  amount: { type: Type.STRING },
                  percentDV: { type: Type.NUMBER },
                },
                required: ["name", "amount", "percentDV"],
              },
            },
            healthScore: { type: Type.INTEGER },
            glycemicImpact: { type: Type.STRING },
            processingLevel: { type: Type.STRING },
            benefits: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            pros: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            clausesAndCons: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            healthTip: { type: Type.STRING },
          },
          required: [
            "dishName",
            "portionEstimate",
            "confidenceScore",
            "calories",
            "macros",
            "micronutrients",
            "healthScore",
            "glycemicImpact",
            "processingLevel",
            "benefits",
            "pros",
            "clausesAndCons",
            "healthTip",
          ],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return res.json({ success: true, nutrition: result });
  } catch (error: any) {
    console.error("Error in /api/food-search:", error);
    return res.status(500).json({ error: error.message || "Failed to search food nutrition." });
  }
});

// --------------------------------------------------------------------------
// Vite Middleware / Static Serving
// --------------------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
