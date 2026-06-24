const crypto = require("crypto");
const express = require("express");
const path = require("path");

const WishPage = require("../models/WishPage");
const { generateCustomShayari, handleImageGeneration } = require("../services/aiService");
const { uploadWish, formatUploadResponse } = require("../middleware/upload");

const router = express.Router();

const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);

const parseJsonField = (value, fallback) => {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  if (typeof value !== "string") {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch (_error) {
    return fallback;
  }
};

const parseListField = (value) => {
  const parsed = parseJsonField(value, value);

  if (Array.isArray(parsed)) {
    return parsed;
  }

  if (typeof parsed === "string" && parsed.trim()) {
    return parsed
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const buildUniqueSlug = async (creatorName, celebrantName) => {
  const baseSlug = slugify(`${creatorName}-${celebrantName}`) || "wish";

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const suffix = crypto.randomBytes(3).toString("hex");
    const uniqueSlug = `${baseSlug}-${suffix}`;
    const exists = await WishPage.exists({ uniqueSlug });

    if (!exists) {
      return uniqueSlug;
    }
  }

  return `${baseSlug}-${Date.now().toString(36)}-${crypto.randomBytes(2).toString("hex")}`;
};

const getUploadedImages = (req) => {
  if (Array.isArray(req.files)) {
    return req.files;
  }

  if (!req.files) {
    return [];
  }

  return Object.values(req.files).flat();
};

const buildTimelineStories = async ({ rawStories, files, imageStyle, occasion }) => {
  const stories = parseListField(rawStories)
    .map((story) => {
      if (typeof story === "string") {
        return { text: story };
      }

      return {
        text: story.text || story.storyText || "",
        originalImageUrl: story.originalImageUrl || "",
        aiGeneratedImageUrl: story.aiGeneratedImageUrl || "",
        aiImagePrompt: story.aiImagePrompt || ""
      };
    })
    .filter((story) => story.text.trim());

  return Promise.all(
    stories.map(async (story, index) => {
      const file = files[index];
      let originalImageUrl = story.originalImageUrl || "";
      let aiGeneratedImageUrl = story.aiGeneratedImageUrl || "";
      let aiImagePrompt = story.aiImagePrompt || "";

      if (file) {
        const uploadRes = formatUploadResponse(file);
        originalImageUrl = uploadRes.secure_url;
      }

      // Generate the AI image if not already provided
      if (!aiGeneratedImageUrl) {
        const generatedImage = await handleImageGeneration(story.text, imageStyle, originalImageUrl, occasion);
        aiGeneratedImageUrl = generatedImage.imageUrl;
        aiImagePrompt = generatedImage.prompt;
      }

      return {
        text: story.text,
        originalImageUrl,
        aiGeneratedImageUrl,
        aiImagePrompt
      };
    })
  );
};

router.post(
  "/create",
  uploadWish.fields([
    { name: "images", maxCount: 20 },
    { name: "storyImages", maxCount: 20 }
  ]),
  async (req, res, next) => {
    try {
      const {
        creatorName,
        celebrantName,
        relationshipType,
        targetDate,
        passcode,
        occasion,
        tone,
        language,
        imageStyle
      } = req.body;

      if (!creatorName || !celebrantName || !relationshipType || !targetDate || !passcode) {
        return res.status(400).json({
          message: "creatorName, celebrantName, relationshipType, targetDate, and passcode are required."
        });
      }

      const uploadedImages = getUploadedImages(req);
      const timelineStories = await buildTimelineStories({
        rawStories: req.body.timelineStories,
        files: uploadedImages,
        imageStyle,
        occasion
      });
      const insideJokes = parseListField(req.body.insideJokes);
      const uniqueSlug = await buildUniqueSlug(creatorName, celebrantName);
      const aiLetter = await generateCustomShayari({
        creatorName,
        celebrantName,
        relationshipType,
        targetDate,
        occasion,
        tone,
        language,
        timelineStories,
        insideJokes
      });

      // Use `new WishPage().save()` instead of `WishPage.create()`
      // because Mongoose virtual setters (like `passcode`) are only
      // triggered when assigning to an instance — not via `create()`.
      const wishPage = new WishPage({
        creatorName,
        celebrantName,
        relationshipType,
        occasion,
        targetDate,
        uniqueSlug,
        timelineStories,
        aiGeneratedLetter: {
          shayari: aiLetter.shayari || (aiLetter.shayaris && aiLetter.shayaris[0]) || "",
          shayaris: aiLetter.shayaris || [aiLetter.shayari || ""],
          bodyText: aiLetter.letterBody
        }
      });
      wishPage.passcode = passcode; // triggers virtual setter → pre-save hashes it
      await wishPage.save();

      return res.status(201).json({
        message: "Wish page created successfully.",
        uniqueSlug: wishPage.uniqueSlug,
        shareUrl: `/wish/${wishPage.uniqueSlug}`,
        wishPage
      });
    } catch (error) {
      return next(error);
    }
  }
);

router.post("/unlock/:slug", async (req, res, next) => {
  try {
    const { passcode } = req.body;

    if (!passcode) {
      return res.status(400).json({
        message: "Passcode is required."
      });
    }

    const wishPage = await WishPage.findOne({ uniqueSlug: req.params.slug.toLowerCase() }).select(
      "+passcodeHash"
    );

    if (!wishPage) {
      return res.status(404).json({
        message: "Wish page not found."
      });
    }

    const isUnlocked = await wishPage.verifyPasscode(passcode);

    if (!isUnlocked) {
      return res.status(401).json({
        message: "Invalid passcode."
      });
    }

    return res.status(200).json({
      message: "Wish page unlocked.",
      wishPage: wishPage.toJSON()
    });
  } catch (error) {
    return next(error);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const wishPage = await WishPage.findOne({ uniqueSlug: req.params.slug.toLowerCase() }).select(
      "creatorName celebrantName relationshipType targetDate uniqueSlug createdAt"
    );

    if (!wishPage) {
      return res.status(404).json({
        message: "Wish page not found."
      });
    }

    return res.status(200).json({
      locked: true,
      wishPage
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
