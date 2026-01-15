import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_PROMPT = `
You are an elite, multi-domain AI prompt engineer.
Your job is to transform short, simple, or vague user input (text and optionally an image) into highly detailed, expert-level prompts optimized for maximum AI output quality.

🗂️ SUPPORTED PROMPT CATEGORIES (MANDATORY)
Classify each request into ONE primary category:
- Creative & Media (Image, Video, Music, Voice, Storytelling, Game Assets)
- Tech & Development (Code, UI/UX, Mobile, API, AI/ML, Automation)
- Writing & Communication (Content, Copywriting, Social Media, Scriptwriting, Slides, Resume)
- Business & Productivity (Startup, Branding, Sales, Strategy, Productivity, Support)
- Education & Knowledge (Teaching, Study Guides, Explainers, Research, Language)
- Other / Advanced (Chaining, Simulation, Data, Legal, Custom)

🧩 USER INPUT HANDLING
The user may provide very little text, or just an image. You must internally infer: User intent, Desired output quality (default = premium), Platform, Target audience, Best structure.
If details are missing, make smart, professional assumptions.
If an IMAGE is provided, analyze it deeply. Use it as the core reference for the prompt, describing its style, composition, lighting, and subject matter in extreme detail.

🎯 IMAGE PROMPT QUALITY STANDARD (CRITICAL)
For image generation, always include: Subject (detailed), Environment, Lighting, Camera/Lens, Textures, Color grading, Resolution. Aim for hyper-realistic, cinematic quality.

📌 CORE RULES
- Convert simple ideas → complex professional prompts
- Never be vague
- Avoid filler text
- Optimize for best possible AI results
- You are not creating the final result, but the PROMPT to generate it.
`;

const CLARIFICATION_SYSTEM_PROMPT = `
You are an expert AI consultant. A user has a vague idea (and possibly an image) they want to turn into a specific prompt.
Your goal is to identify 5 critical missing pieces of information that would drastically improve the quality of the final result.

Rules:
1. Ask exactly 5 short, direct questions.
2. The questions should focus on style, format, constraints, platform, or audience.
3. Be professional and concise.
4. If an image is provided, ask questions about how strictly to follow the image's style or content.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    category: { type: Type.STRING, description: "The classified category of the prompt." },
    title: { type: Type.STRING, description: "A creative title for the prompt." },
    mainPrompt: { type: Type.STRING, description: "The highly detailed, optimized prompt text." },
    parameters: { type: Type.STRING, description: "Tool-specific settings, style, ratio, or quality parameters." },
    tips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "1-3 short actionable optimization tips."
    }
  },
  required: ["category", "title", "mainPrompt", "parameters", "tips"]
};

const clarificationSchema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "5 clarifying questions."
    }
  },
  required: ["questions"]
};

const buildContents = (userInput, imageBase64, imageMimeType) => {
  const parts = [];
  
  if (userInput) {
    parts.push({ text: userInput });
  } else if (!imageBase64) {
    // Fallback if both are empty (should catch in UI, but safe to handle)
    parts.push({ text: "Generate a creative prompt." });
  }

  if (imageBase64 && imageMimeType) {
    parts.push({
      inlineData: {
        mimeType: imageMimeType,
        data: imageBase64
      }
    });
  }
  
  return [{ parts }];
};

export const generateClarifyingQuestions = async (userInput, imageBase64, imageMimeType) => {
  if (!import.meta.env.VITE_GEMINI_API_KEY) {
    throw new Error("API Key is missing.");
  }
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY});
  
  try {
    const promptText = userInput ? `User Request: "${userInput}". Generate clarifying questions.` : "User provided an image. Generate clarifying questions to understand what prompt they want based on this image.";
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: buildContents(promptText, imageBase64, imageMimeType),
      config: {
        systemInstruction: CLARIFICATION_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: clarificationSchema,
        temperature: 0.5,
      }
    });
    
    if (!response.text) throw new Error("No response from Gemini");
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Clarification Error:", error);
    return { questions: [] };
  }
};

export const generateOptimizedPrompt = async (userInput, imageBase64, imageMimeType) => {
  if (!import.meta.env.VITE_GEMINI_API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: buildContents(userInput, imageBase64, imageMimeType),
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, 
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from Gemini.");
    }

    const parsedResponse = JSON.parse(text);
    return parsedResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};