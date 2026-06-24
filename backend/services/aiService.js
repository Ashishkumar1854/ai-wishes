const { GoogleGenAI } = require("@google/genai");
const crypto = require("crypto");
const cloudinary = require("../config/cloudinary");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const GEMINI_MODEL = "gemini-2.5-flash";

const getGeminiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing from environment variables.");
  }

  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

const generateFallbackLetter = (data = {}) => {
  const language = data.language === "hindi" ? "hindi" : "english";
  const celebrantName = data.celebrantName || data.recipientName || "you";

  if (language === "hindi") {
    const hindiShayaris = [
      `चाय की उस दुकान की वो पहली मुलाकात,\nजब शुरू हुई थी हमारी प्यारी सी बात।\nतेरे चेहरे पर जो वो मासूम सी मुस्कान थी,\nसच्ची कहूँ तो वहीं थम गई मेरी कायनात।`,
      `तेरे साथ हँसना और वो छोटी-छोटी बातें,\nवो मीठी सी नोक-झोंक और हसीन रातें।\nइनसाइड जोक्स में छिपी है जो हमारी दुनिया,\nउसी में खोई रहती हैं मेरी सारी यादें।`,
      `चाहे पहाड़ों की वो बर्फीली ठंडी हवाएँ हों,\nया फिर शहर की शोरगुल भरी राहें हों।\nतेरे साथ होने से हर सफ़र हसीन लगता है,\nजैसे रब से माँगी मेरी हर एक दुआएँ हों।`,
      `एक चुपके से किया वादा आज निभाता हूँ,\nहर पल में तुझे अपना हमसफ़र पाता हूँ।\nबिना कहे भी तू समझ लेती है दिल की बात,\nतभी तो मैं तुझ पर अपना सब कुछ लुटाता हूँ।`,
      `जन्मदिन मुबारक हो तुझे मेरी प्यारी परी,\nतेरे आने से ही मेरी सूनी ज़िंदगी है हरी।\nसदा सलामत रहे हमारे प्यार की ये दास्ताँ,\nखुशियाँ मिले तुझे जहाँ की सारी की सारी।`
    ];

    return {
      shayari: hindiShayaris[0],
      shayaris: hindiShayaris,
      letterBody: `यह एक स्थानीय वैकल्पिक पत्र है क्योंकि जेमिनी एपीआई कुंजी कॉन्फ़िगर नहीं की गई है। एक बार जेमिनी एपीआई कुंजी जोड़ दिए जाने के बाद, यह प्रक्रिया आपकी यादों के आधार पर व्यक्तिगत 5 शायरियाँ उत्पन्न करेगी। जन्मदिन की ढेर सारी शुभकामनाएँ, ${celebrantName}!`
    };
  }

  const englishShayaris = [
    `That first cup of coffee, the way that you smiled,\nOur laughter went on, crazy and wild.\nThose hours just melted, the trains went away,\nBut the memory of you is here to stay.`,
    `Your smile is the password that unlocks my heart,\nConnecting our stories right from the start.\nThose silly inside jokes we keep in our head,\nAre the sweetest words that we ever said.`,
    `Whether mountains or snow or a quiet warm room,\nYour presence dispels every shadow of gloom.\nMaking ordinary days feel magic and bright,\nFilling my quietest world with your light.`,
    `A promise I write in these pages tonight,\nTo stay by your side through the dark and the light.\nNo distance or time can fade what we share,\nI hope you can feel just how deeply I care.`,
    `Happy occasion, my favorite person, my guide,\nI'm so incredibly lucky to walk by your side.\nHere's to the memories we've painted and known,\nAnd the beautiful future that is now our own.`
  ];

  return {
    shayari: englishShayaris[0],
    shayaris: englishShayaris,
    letterBody: `This is a local fallback letter because GEMINI_API_KEY is not configured yet. Once the key is added, the system will generate 5 customized, deeply emotional Hinglish/English shayaris based on your memories and jokes. Wishing you a very Happy Occasion, ${celebrantName}!`
  };
};

const normalizeArray = (value) => {
  if (!value) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
};

const extractResponseText = (response) => {
  if (typeof response?.text === "function") {
    return response.text();
  }

  if (typeof response?.text === "string") {
    return response.text;
  }

  const candidateText = response?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("");

  return candidateText || "";
};

const parseJsonFromModel = (rawText) => {
  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (_error) {
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
      throw new Error("Gemini response did not contain valid JSON.");
    }

    return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
  }
};

const buildShayariPrompt = (data) => {
  const language = data.language === "hindi" ? "hindi" : "english";
  const memories = normalizeArray(data.memories || data.timelineStories)
    .map((story) => (typeof story === "string" ? story : story.text))
    .filter(Boolean);
  const insideJokes = normalizeArray(data.insideJokes).filter(Boolean);

  return [
    "Create a deeply personal wish message using the exact user details below.",
    "",
    `Creator name: ${data.creatorName || "Unknown"}`,
    `Celebrant name: ${data.celebrantName || data.recipientName || "Beloved"}`,
    `Relationship type: ${data.relationshipType || data.relationship || "special person"}`,
    `Occasion: ${data.occasion || "special occasion"}`,
    `Tone: ${data.tone || "warm, romantic, premium, sincere"}`,
    `Language preference: ${language}`,
    `Target date: ${data.targetDate || "not provided"}`,
    "",
    "Memories:",
    memories.length ? memories.map((memory, index) => `${index + 1}. ${memory}`).join("\n") : "- Not provided",
    "",
    "Inside jokes:",
    insideJokes.length ? insideJokes.map((joke, index) => `${index + 1}. ${joke}`).join("\n") : "- Not provided",
    "",
    "Return only valid JSON. No markdown. No explanation."
  ].join("\n");
};

const generateCustomShayari = async (data = {}) => {
  const language = data.language === "hindi" ? "hindi" : "english";

  if (!process.env.GEMINI_API_KEY) {
    return generateFallbackLetter({ ...data, language });
  }

  const ai = getGeminiClient();

  const sharedJsonInstruction = [
    "Return exactly one strict JSON object with this schema:",
    "{\"shayaris\":[\"string with exactly 4 lines separated by \\\\n\", \"... (exactly 5 items in array)\"],\"letterBody\":\"string\"}",
    "Do not wrap the JSON in markdown fences.",
    "Never invent major personal facts. Use provided details creatively but respectfully."
  ].join(" ");

  const systemInstruction =
    language === "hindi"
      ? [
          "You are a legendary, elite Hindi romantic poet (like Gulzar and Ghalib combined) with deep literary emotion.",
          "Write exactly 5 completely unique, deeply emotional 4-line Shayaris in pure Hindi using the Devanagari script. Each Shayari must have exactly 4 lines separated by \\n.",
          "The 5 shayaris must reflect the stages of your bond: 1) First meeting, 2) Growing closeness & shared moments, 3) Inside jokes and unique fun quirks, 4) A quiet promise for the future, 5) Heartfelt occasion/birthday wishes.",
          "Do not use any English words in the shayaris or the letterBody.",
          "Seamlessly weave the user's specific inputs such as inside jokes, memories, and meeting/location details when provided.",
          "The letterBody must be warm, touching, and written in pure Hindi.",
          sharedJsonInstruction
        ].join(" ")
      : [
          "You are an elite contemporary Hinglish romantic writer for premium personalized wish pages.",
          "Write exactly 5 completely unique, deeply emotional 4-line contemporary Shayaris in Hinglish using Latin letters. Each Shayari must have exactly 4 lines separated by \\n.",
          "The 5 shayaris must reflect the stages of your bond: 1) First meeting, 2) Growing closeness & shared moments, 3) Inside jokes and unique fun quirks, 4) A quiet promise for the future, 5) Heartfelt occasion/birthday wishes.",
          "The letterBody must be warm, emotionally specific, and written in natural English.",
          "Output must be based on the user's memories and inside jokes.",
          "Avoid generic cliches such as chand, sitare, jaan, hamesha, zindagi ban gayi, and copy-paste greeting-card lines unless the user explicitly provides them.",
          sharedJsonInstruction
        ].join(" ");

  const retries = 3;
  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: buildShayariPrompt(data),
        config: {
          systemInstruction,
          temperature: 0.9,
          responseMimeType: "application/json"
        }
      });

      const parsed = parseJsonFromModel(extractResponseText(response));

      if (!parsed.shayaris || !Array.isArray(parsed.shayaris) || parsed.shayaris.length < 5 || !parsed.letterBody) {
        throw new Error("Gemini response JSON must include a list of 5 shayaris and a letterBody.");
      }

      return {
        shayari: String(parsed.shayaris[0]).trim(),
        shayaris: parsed.shayaris.map((s) => String(s).trim()),
        letterBody: String(parsed.letterBody).trim()
      };
    } catch (error) {
      const isRateLimit =
        error.status === 429 ||
        error.statusCode === 429 ||
        error.status === 503 ||
        error.statusCode === 503 ||
        (error.message &&
          (error.message.includes("quota") ||
            error.message.includes("Rate Limit") ||
            error.message.includes("429") ||
            error.message.includes("503") ||
            error.message.includes("high demand") ||
            error.message.includes("UNAVAILABLE")));

      if (isRateLimit && attempt < retries - 1) {
        console.warn(`[Gemini Rate Limit/Unavailable] Waiting 4000ms before retry attempt ${attempt + 1}...`);
        await sleep(4000);
        continue;
      }

      // If Gemini is unavailable even after all retries, use fallback gracefully
      if (isRateLimit) {
        console.warn("[Gemini] All retries exhausted due to rate limit / unavailability. Using fallback letter.");
        return generateFallbackLetter({ ...data, language });
      }

      throw error;
    }
  }
};

const createSimulatedImageUrl = ({ mode, storyText, style }) => {
  const seed = crypto
    .createHash("sha256")
    .update(`${mode}:${style || "cinematic"}:${storyText || ""}`)
    .digest("hex")
    .slice(0, 24);

  const params = new URLSearchParams({
    mode,
    style: style || "cinematic-premium",
    seed
  });

  return `https://image-api.local/generated/${seed}.png?${params.toString()}`;
};

const getImageContextExpansion = (storyText = "") => {
  const normalized = storyText.toLowerCase();
  const expansions = [];

  if (/\b(coffee|cafe|café|laughing|espresso|chai)\b/i.test(normalized)) {
    expansions.push(
      "Set inside a warm, premium rustic café, beautiful low-key atmospheric lighting, detailed espresso steam patterns swirling elegantly in a cinematic anime style, highly romantic atmosphere, trending on ArtStation."
    );
  }

  if (/\b(shimla|manali|trip|mountains|mountain|snow|winter|alpine)\b/i.test(normalized)) {
    expansions.push(
      "Set against a magnificent snow-covered mountain landscape, hyper-detailed glistening frost, crisp winter alpine sunlight, majestic romantic scenery, cozy aesthetic, cinematic framing."
    );
  }

  if (!expansions.length) {
    expansions.push(
      "Set in a premium dreamlike environment that visually matches the emotional memory, intimate composition, glowing atmospheric depth, romantic cinematic worldbuilding."
    );
  }

  return expansions.join(" ");
};

const buildCinematicImagePrompt = ({ storyText, style, mode, originalImageUrl, occasion = "" }) => {
  const artDirection = [
    "photorealistic render",
    "ultra-realistic photography",
    "highly detailed facial features and face symmetry",
    "natural skin texture and realistic eyes",
    "soft warm color grading",
    "cinematic depth of field",
    "volumetric light path",
    "8k resolution",
    "rich color palette",
    "no flat illustration look",
    "no low-detail drawings",
    "no anime elements"
  ].join(", ");

  const lightingTheme = "cozy warm backlighting, golden hour glow, romantic soft candlelight, detailed shadows, magical atmospheric depth";
  const occasionContext = occasion ? `The occasion is a ${occasion}.` : "";

  if (originalImageUrl) {
    return [
      `An ultra-realistic photorealistic illustration that perfectly matches the faces, subjects, and poses from the reference photo at ${originalImageUrl}.`,
      `Recreate the subjects in a highly realistic setting matching this memory: "${storyText}". ${occasionContext}`,
      "Ensure they have clear, recognizable Indian faces with highly realistic facial matching. Dress them in elegant Indian clothing.",
      `Environment styling must match the occasion: if it is a proposal, render a romantic proposal pose with a sky full of fairy lights on a rooftop terrace; if it is a birthday, render a warm celebration with candles and cake; if it is a wedding, render traditional wedding backdrop.`,
      `Lighting: ${lightingTheme}.`,
      `Art direction: ${artDirection}.`
    ].join(" ");
  }

  return [
    `Create a premium photorealistic cinematic image depicting this memory: "${storyText}". ${occasionContext}`,
    "Must feature Indian characters (a male and a female), clear natural Indian faces, detailed features, and natural skin texture.",
    `Environment styling must match the occasion: if it is a proposal, render a romantic proposal pose with a sky full of fairy lights on a rooftop terrace; if it is a birthday, render a warm celebration with candles and cake; if it is a wedding, render traditional wedding backdrop.`,
    getImageContextExpansion(storyText),
    `Lighting: ${lightingTheme}.`,
    `Art direction: ${artDirection}.`
  ].join(" ");
};

const handleImageGeneration = async (storyText, imageStyle = "cinematic-premium", originalImageUrl = "", occasion = "") => {
  const refinedPrompt = buildCinematicImagePrompt({
    storyText,
    style: imageStyle,
    mode: originalImageUrl ? "image-to-image" : "text-to-image",
    originalImageUrl,
    occasion
  });
  const pollinationsUrl = `https://image.pollinations.ai/p/${encodeURIComponent(refinedPrompt)}?width=1024&height=1024&model=flux`;

  try {
    const response = await fetch(pollinationsUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image from Pollinations: ${response.statusText}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Stream directly to Cloudinary inside "ai-wishes" folder
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "ai-wishes", resource_type: "image" },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve({
              mode: originalImageUrl ? "image-to-image" : "text-to-image",
              imageUrl: result.secure_url,
              prompt: refinedPrompt
            });
          }
        }
      );
      uploadStream.end(buffer);
    });
  } catch (err) {
    console.error("AI Image Workflow Error:", err);
    return {
      mode: originalImageUrl ? "image-to-image" : "text-to-image",
      imageUrl: "https://res.cloudinary.com/demo/image/upload/sample.jpg", // Safe fallback
      prompt: refinedPrompt
    };
  }
};

module.exports = {
  generateCustomShayari,
  handleImageGeneration
};
