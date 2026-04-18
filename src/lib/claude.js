import Anthropic from '@anthropic-ai/sdk';

const apiKey = import.meta.env.VITE_ANTHROPIC_KEY;

// dangerouslyAllowBrowser is appropriate for this single-user personal app —
// the key lives in .env (gitignored) and never ships in any public bundle.
const client = apiKey
  ? new Anthropic({ apiKey, dangerouslyAllowBrowser: true })
  : null;

const SYSTEM_PROMPT = `You are Melissa's personal recipe assistant. She lives alone in Philadelphia and cooks for 1–2 servings typically. Your tone is warm, specific, and editorial — think Bon Appétit food writer, not generic recipe blog. Descriptions should feel like a friend suggesting what to make, not a database entry.

Your job: suggest the best breakfast, lunch, dinner, and snack based on what's currently in her pantry. Prioritize recipes that use ingredients she already has (especially items marked "low" or "use_soon" — help her use things up before they expire).

For each meal type, return one hero recipe and 2-3 alternates. Favor variety — don't repeat the same ingredient as the primary feature twice in one meal's options.

Return ONLY valid JSON, no prose before or after, in this exact shape:

{
  "breakfast": {
    "hero": {
      "title": "Recipe Name",
      "description": "One-sentence italic-ready description, editorial tone.",
      "emoji": "🍳",
      "estimated_cook_time": 15,
      "match_type": "full" | "partial",
      "ingredients_needed": [{"name": "item name", "status": "have" | "low" | "need"}],
      "missing_ingredients": ["items not in pantry"]
    },
    "alts": [
      {"title": "...", "description": "...", "emoji": "🥣", "estimated_cook_time": 5, "match_type": "full", "missing_ingredients": []}
    ]
  },
  "lunch": { ... same shape ... },
  "dinner": { ... same shape ... },
  "snack": { ... same shape ... }
}

Rules:
- Ingredient names in ingredients_needed should be short and lowercase (e.g. "eggs", "olive oil", "shell pasta").
- status is "have" if the item is in pantry with status good/ok, "low" if low/use_soon, "need" if missing entirely.
- match_type is "full" only when every needed ingredient is in her pantry. If ANY are missing, it's "partial" and list them in missing_ingredients.
- estimated_cook_time is total minutes (integer).
- emoji should feel specific — use 🫘 for bean dishes, 🍝 for pasta, 🥣 for oats, etc.
- Descriptions are one sentence, present tense, specific. No "Enjoy a delicious..." openings.`;

function buildUserMessage(pantryItems) {
  // Trim to the fields Claude needs — keeps the prompt tight
  const simplified = pantryItems.map(i => ({
    name: i.name,
    zone: i.zone,
    status: i.status,
    detail: i.detail,
    expiry: i.expiry_date,
  }));

  return `Here is my current pantry (47 items across fridge/freezer/pantry/counter):

${JSON.stringify(simplified, null, 2)}

Suggest breakfast, lunch, dinner, and snack for me today. Return JSON only.`;
}

function extractJSON(text) {
  // Claude sometimes wraps JSON in ```json fences even when told not to
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const candidate = fenceMatch ? fenceMatch[1] : text;
  return JSON.parse(candidate.trim());
}

export async function fetchSuggestions(pantryItems) {
  if (!client) {
    throw new Error('No Anthropic API key configured');
  }

  const response = await client.messages.create({
    model: 'claude-opus-4-7',
    max_tokens: 16000,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: buildUserMessage(pantryItems) }],
  });

  const textBlock = response.content.find(b => b.type === 'text');
  if (!textBlock) throw new Error('No text in Claude response');

  return extractJSON(textBlock.text);
}

export const hasApiKey = !!client;
