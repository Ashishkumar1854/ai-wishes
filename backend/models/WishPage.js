const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const timelineStorySchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },
    originalImageUrl: {
      type: String,
      trim: true,
      default: ""
    },
    aiGeneratedImageUrl: {
      type: String,
      trim: true,
      default: ""
    },
    aiImagePrompt: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { _id: false }
);

const aiGeneratedLetterSchema = new mongoose.Schema(
  {
    shayari: {
      type: String,
      trim: true,
      default: ""
    },
    shayaris: {
      type: [String],
      default: []
    },
    bodyText: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { _id: false }
);

const wishPageSchema = new mongoose.Schema(
  {
    creatorName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    celebrantName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    relationshipType: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    occasion: {
      type: String,
      trim: true,
      default: "Birthday",
      maxlength: 80
    },
    targetDate: {
      type: Date,
      required: true
    },
    uniqueSlug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
      match: [/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens."]
    },
    passcodeHash: {
      type: String,
      required: true,
      select: false
    },
    timelineStories: {
      type: [timelineStorySchema],
      default: [],
      validate: {
        validator(stories) {
          return stories.length <= 20;
        },
        message: "A wish page can contain up to 20 timeline stories."
      }
    },
    aiGeneratedLetter: {
      type: aiGeneratedLetterSchema,
      default: () => ({})
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        delete ret.passcodeHash;
        delete ret.id;
        return ret;
      }
    },
    toObject: {
      virtuals: true,
      transform(_doc, ret) {
        delete ret.passcodeHash;
        delete ret.id;
        return ret;
      }
    }
  }
);

wishPageSchema
  .virtual("passcode")
  .set(function setPasscode(passcode) {
    this._passcode = passcode;
  });

// IMPORTANT: Hash must happen in pre("validate") NOT pre("save")
// because Mongoose runs schema `required` validators AFTER pre("validate")
// but BEFORE pre("save"). So passcodeHash must be set before required check.
wishPageSchema.pre("validate", async function hashAndRequirePasscode(next) {
  // Validate presence
  if (this.isNew && !this._passcode && !this.passcodeHash) {
    this.invalidate("passcode", "Passcode is required to protect the wish page.");
    return next();
  }

  // Hash the passcode if provided
  if (this._passcode) {
    try {
      const salt = await bcrypt.genSalt(12);
      this.passcodeHash = await bcrypt.hash(this._passcode, salt);
      this._passcode = undefined;
    } catch (error) {
      return next(error);
    }
  }

  return next();
});

wishPageSchema.methods.verifyPasscode = function verifyPasscode(passcode) {
  return bcrypt.compare(passcode, this.passcodeHash);
};

const WishPage = mongoose.model("WishPage", wishPageSchema);

module.exports = WishPage;
