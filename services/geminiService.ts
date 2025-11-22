import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Product, RoundupConfig, GeneratedContent } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const contentSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    metaTitle: { type: Type.STRING, description: "SEO optimized title for the blog post" },
    metaDescription: { type: Type.STRING, description: "SEO meta description (<160 chars)" },
    introduction: { type: Type.STRING, description: "Engaging introduction hook" },
    productReviews: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          productId: { type: Type.STRING, description: "The ID of the product being reviewed" },
          content: { type: Type.STRING, description: "Detailed review paragraph (approx 150 words)" },
          pros: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of 3-4 pros" },
          cons: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of 1-2 cons" }
        },
        required: ["productId", "content", "pros", "cons"]
      }
    },
    comparisonTable: {
      type: Type.OBJECT,
      properties: {
        headers: { 
          type: Type.ARRAY, 
          items: { type: Type.STRING }, 
          description: "Table column headers (e.g. Product Name, Price, Weight, Rating)" 
        },
        rows: { 
          type: Type.ARRAY, 
          items: { 
            type: Type.OBJECT,
            properties: {
              productId: { type: Type.STRING, description: "The ID of the product for this row" },
              values: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING }, 
                description: "Cell values corresponding strictly to the order of headers" 
              }
            },
            required: ["productId", "values"],
            description: "Row data for a single product" 
          } 
        }
      },
      required: ["headers", "rows"]
    },
    conclusion: { type: Type.STRING, description: "Final verdict and CTA" }
  },
  required: ["metaTitle", "metaDescription", "introduction", "productReviews", "comparisonTable", "conclusion"]
};

export const generateRoundupContent = async (
  products: Product[],
  config: RoundupConfig
): Promise<GeneratedContent> => {
  
  const productContext = products.map(p => 
    `ID: ${p.id} | Name: ${p.title} | Features: ${p.features.join(', ')} | Price: ${p.price} | Rating: ${p.rating}`
  ).join('\n');

  const prompt = `
    You are an expert affiliate marketing content writer. 
    Write a high-quality product roundup article.
    
    Tone: ${config.tone}
    Language: ${config.language}
    Format: ${config.format}
    
    Products to review:
    ${productContext}
    
    Requirements:
    1. Create a unique review for each product ID listed.
    2. Generate a comparison table. 
       - 'headers' must include "Product Name" as the first column, followed by relevant specs.
       - 'rows' must contain the 'productId' and a 'values' array where each string corresponds to the column in 'headers'.
    3. Ensure the output is valid JSON matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: contentSchema,
        systemInstruction: "You are SmartPick AI, a specialized engine for creating SEO-optimized buying guides.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeneratedContent;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};