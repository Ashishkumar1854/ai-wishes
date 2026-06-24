import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ImagePlus, Info, LockKeyhole, Sparkles, Wand2, X } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const stepCount = 4;

const copy = {
  english: {
    steps: ["People", "Moment", "Memories", "Security"],
    badge: "Wish Builder",
    title: "Create the secret memory page",
    yourName: "Your name",
    theirName: "Their name",
    relationship: "Relationship",
    occasion: "Occasion",
    revealDate: "Reveal date",
    writingTone: "Writing tone",
    meetingStory: "Meeting story or favorite moment",
    storyPlaceholder:
      "Write one memory per line. Example: The first coffee date where we both ordered the same thing.",
    uploadPhotos: "Upload memory photos",
    choosePhotos: "Choose photos",
    imageSelected: "image selected",
    imagesSelected: "images selected",
    aiImageNote:
      "No photos? No problem! Leave it blank and our AI will magically paint a custom artwork based on your meeting story.",
    insideJokes: "Inside jokes",
    jokesPlaceholder: "Write nicknames, private jokes, or tiny details only they will understand.",
    passcode: "Secret unlock passcode",
    passcodePlaceholder: "Their nickname, special date, or secret word",
    passcodeHelp: "The recipient will see a locked surprise first. Only this passcode opens the wish page.",
    back: "Back",
    next: "Next",
    generating: "Generating...",
    generate: "Generate Wish",
    wishCreated: "Wish created",
    ready: "Your secret page is ready.",
    shareLink: "Share link",
    openPage: "Open Page",
    close: "Close",
    validation: {
      creatorName: "Your name is required.",
      celebrantName: "Their name is required.",
      targetDate: "Reveal date is required.",
      timelineStories: "Add at least one memory.",
      passcode: "Secret passcode is required."
    },
    relationships: [
      ["Girlfriend", "Girlfriend"],
      ["Boyfriend", "Boyfriend"],
      ["Best Friend", "Best Friend"],
      ["Partner", "Partner"],
      ["Crush", "Crush"]
    ],
    occasions: [
      ["Birthday", "Birthday"],
      ["Anniversary", "Anniversary"],
      ["Proposal", "Proposal"],
      ["Friendship Day", "Friendship Day"],
      ["Just Because", "Just Because"]
    ],
    tones: [
      ["Romantic and playful", "Romantic and playful"],
      ["Emotional and poetic", "Emotional and poetic"],
      ["Funny and filmy", "Funny and filmy"],
      ["Soft and minimal", "Soft and minimal"]
    ]
  },
  hindi: {
    steps: ["लोग", "पल", "यादें", "सुरक्षा"],
    badge: "विश बिल्डर",
    title: "सीक्रेट मेमोरी पेज बनाएं",
    yourName: "आपका नाम",
    theirName: "उनका नाम",
    relationship: "रिश्ता",
    occasion: "मौका",
    revealDate: "रिवील तारीख",
    writingTone: "लेखन का भाव",
    meetingStory: "पहली मुलाकात या पसंदीदा याद",
    storyPlaceholder: "हर लाइन में एक याद लिखें। जैसे: पहली कॉफी डेट जहां बातें रुक ही नहीं रही थीं।",
    uploadPhotos: "यादों की तस्वीरें अपलोड करें",
    choosePhotos: "तस्वीरें चुनें",
    imageSelected: "तस्वीर चुनी गई",
    imagesSelected: "तस्वीरें चुनी गईं",
    aiImageNote:
      "No photos? No problem! Leave it blank and our AI will magically paint a custom artwork based on your meeting story.",
    insideJokes: "इनसाइड जोक्स",
    jokesPlaceholder: "निकनेम, निजी मजाक, या ऐसी छोटी बातें लिखें जो सिर्फ उन्हें समझ आएं।",
    passcode: "सीक्रेट अनलॉक पासकोड",
    passcodePlaceholder: "उनका निकनेम, खास तारीख, या सीक्रेट शब्द",
    passcodeHelp: "रिसीपिएंट पहले लॉक्ड सरप्राइज देखेगा। यही पासकोड विश पेज खोलेगा।",
    back: "वापस",
    next: "आगे",
    generating: "बन रहा है...",
    generate: "विश बनाएं",
    wishCreated: "विश बन गई",
    ready: "आपका सीक्रेट पेज तैयार है।",
    shareLink: "शेयर लिंक",
    openPage: "पेज खोलें",
    close: "बंद करें",
    validation: {
      creatorName: "आपका नाम जरूरी है।",
      celebrantName: "उनका नाम जरूरी है।",
      targetDate: "रिवील तारीख जरूरी है।",
      timelineStories: "कम से कम एक याद लिखें।",
      passcode: "सीक्रेट पासकोड जरूरी है।"
    },
    relationships: [
      ["Girlfriend", "गर्लफ्रेंड"],
      ["Boyfriend", "बॉयफ्रेंड"],
      ["Best Friend", "बेस्ट फ्रेंड"],
      ["Partner", "पार्टनर"],
      ["Crush", "क्रश"]
    ],
    occasions: [
      ["Birthday", "जन्मदिन"],
      ["Anniversary", "एनिवर्सरी"],
      ["Proposal", "प्रपोजल"],
      ["Friendship Day", "फ्रेंडशिप डे"],
      ["Just Because", "बस यूं ही"]
    ],
    tones: [
      ["Romantic and playful", "रोमांटिक और प्यारा"],
      ["Emotional and poetic", "भावुक और काव्यात्मक"],
      ["Funny and filmy", "मजेदार और फिल्मी"],
      ["Soft and minimal", "नरम और सादा"]
    ]
  }
};

const initialForm = {
  creatorName: "",
  celebrantName: "",
  relationshipType: "Girlfriend",
  targetDate: "",
  occasion: "Birthday",
  tone: "Romantic and playful",
  timelineStories: "",
  insideJokes: "",
  passcode: "",
  imageFiles: []
};

const inputClass = "field";
const labelClass = "mb-2 block text-sm font-semibold text-stone-800";

const MultiStepForm = ({ open, onClose, language = "english" }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdWish, setCreatedWish] = useState(null);

  const t = copy[language] || copy.english;
  const progress = useMemo(() => ((activeStep + 1) / stepCount) * 100, [activeStep]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const nextStep = () => setActiveStep((step) => Math.min(step + 1, t.steps.length - 1));
  const previousStep = () => setActiveStep((step) => Math.max(step - 1, 0));

  const handleFiles = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    updateField("imageFiles", [...form.imageFiles, ...selectedFiles]);
  };

  const removeFile = (idx) => {
    updateField("imageFiles", form.imageFiles.filter((_, i) => i !== idx));
  };

  const validateForm = () => {
    if (!form.creatorName.trim()) return t.validation.creatorName;
    if (!form.celebrantName.trim()) return t.validation.celebrantName;
    if (!form.targetDate) return t.validation.targetDate;
    if (!form.timelineStories.trim()) return t.validation.timelineStories;
    if (!form.passcode.trim()) return t.validation.passcode;
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const formData = new FormData();
      const timelineStories = form.timelineStories
        .split(/\r?\n/)
        .map((text) => text.trim())
        .filter(Boolean)
        .map((text) => ({ text }));
      const insideJokes = form.insideJokes
        .split(/\r?\n/)
        .map((text) => text.trim())
        .filter(Boolean);

      formData.append("creatorName", form.creatorName);
      formData.append("celebrantName", form.celebrantName);
      formData.append("relationshipType", form.relationshipType);
      formData.append("targetDate", form.targetDate);
      formData.append("occasion", form.occasion);
      formData.append("tone", form.tone);
      formData.append("language", language);
      formData.append("timelineStories", JSON.stringify(timelineStories));
      formData.append("insideJokes", JSON.stringify(insideJokes));
      formData.append("passcode", form.passcode);

      form.imageFiles.forEach((file) => {
        formData.append("storyImages", file);
      });

      const response = await fetch(`${API_BASE}/api/wishes/create`, {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not create the wish page.");
      }

      setCreatedWish({
        ...data,
        absoluteShareUrl: `${window.location.origin}${data.shareUrl}`
      });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/54 px-4 py-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.form
            onSubmit={handleSubmit}
            className="glass-surface relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.6rem]"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {createdWish ? (
              <div className="text-center">
                <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-[#23847c] text-white shadow-glass">
                  <Sparkles size={24} />
                </div>
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[#e85d4f]">{t.wishCreated}</p>
                <h2 className="mt-3 text-3xl font-black text-stone-950 sm:text-5xl">{t.ready}</h2>
                <div className="mt-6 rounded-2xl border border-white/50 bg-white/50 p-4 text-left">
                  <p className="mb-2 text-sm font-bold text-stone-700">{t.shareLink}</p>
                  <a className="break-all text-base font-black text-[#23847c]" href={createdWish.shareUrl}>
                    {createdWish.absoluteShareUrl}
                  </a>
                </div>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={createdWish.shareUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-950 px-6 py-3 font-black text-white transition hover:bg-stone-800"
                  >
                    {t.openPage}
                    <ArrowRight size={18} />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-full border border-stone-900/10 bg-white/60 px-6 py-3 font-black text-stone-900 transition hover:bg-white"
                  >
                    {t.close}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-shrink-0 px-5 pb-0 pt-5 sm:px-7 sm:pt-7">
              <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/45 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-teal-800">
                  <Wand2 size={14} />
                  {t.badge}
                </div>
                <h2 className="text-2xl font-black text-stone-950 sm:text-3xl">{t.title}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="rounded-full border border-stone-900/10 bg-white/50 p-3 text-stone-800 transition hover:bg-white"
              >
                <X size={18} />
              </button>
            </div>
            </div>

            <div className="flex-shrink-0 px-5 sm:px-7">
            <div className="mb-7">
              <div className="mb-3 flex flex-wrap gap-2">
                {t.steps.map((step, index) => (
                  <button
                    type="button"
                    key={step}
                    onClick={() => setActiveStep(index)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                      activeStep === index ? "bg-stone-950 text-white" : "bg-white/48 text-stone-700 hover:bg-white"
                    }`}
                  >
                    {step}
                  </button>
                ))}
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/50">
                <motion.div className="h-full rounded-full bg-[#e85d4f]" animate={{ width: `${progress}%` }} />
              </div>
            </div>
            </div>

            {/* Scrollable content area */}
            <div className="flex-1 overflow-y-auto px-5 pb-2 sm:px-7">

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.2 }}
              >
                {activeStep === 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label>
                      <span className={labelClass}>{t.yourName}</span>
                      <input
                        className={inputClass}
                        value={form.creatorName}
                        onChange={(event) => updateField("creatorName", event.target.value)}
                        placeholder="Ashish"
                      />
                    </label>
                    <label>
                      <span className={labelClass}>{t.theirName}</span>
                      <input
                        className={inputClass}
                        value={form.celebrantName}
                        onChange={(event) => updateField("celebrantName", event.target.value)}
                        placeholder="Aarohi"
                      />
                    </label>
                    <label>
                      <span className={labelClass}>{t.relationship}</span>
                      <select
                        className={inputClass}
                        value={form.relationshipType}
                        onChange={(event) => updateField("relationshipType", event.target.value)}
                      >
                        {t.relationships.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span className={labelClass}>{t.occasion}</span>
                      <select
                        className={inputClass}
                        value={form.occasion}
                        onChange={(event) => updateField("occasion", event.target.value)}
                      >
                        {t.occasions.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                ) : null}

                {activeStep === 1 ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label>
                      <span className={labelClass}>{t.revealDate}</span>
                      <input
                        type="date"
                        className={inputClass}
                        value={form.targetDate}
                        onChange={(event) => updateField("targetDate", event.target.value)}
                      />
                    </label>
                    <label>
                      <span className={labelClass}>{t.writingTone}</span>
                      <select
                        className={inputClass}
                        value={form.tone}
                        onChange={(event) => updateField("tone", event.target.value)}
                      >
                        {t.tones.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="sm:col-span-2">
                      <span className={labelClass}>{t.meetingStory}</span>
                      <textarea
                        className={`${inputClass} min-h-32 resize-y`}
                        value={form.timelineStories}
                        onChange={(event) => updateField("timelineStories", event.target.value)}
                        placeholder={t.storyPlaceholder}
                      />
                    </label>
                  </div>
                ) : null}

                {activeStep === 2 ? (
                  <div className="grid gap-4">
                    <div>
                      <span className={labelClass}>{t.uploadPhotos}</span>
                      {/* Hidden native input — triggered by the styled button below */}
                      <input
                        id="memory-photos-input"
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFiles}
                        className="hidden"
                      />
                      <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-stone-900/20 bg-white/42 p-4">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => document.getElementById("memory-photos-input").click()}
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-[#c9546a] hover:scale-105"
                          >
                            <ImagePlus size={15} />
                            {t.choosePhotos}
                          </button>
                          <span className="truncate text-sm text-stone-500">
                            {form.imageFiles.length
                              ? `${form.imageFiles.length} ${form.imageFiles.length === 1 ? t.imageSelected : t.imagesSelected}`
                              : <span className="flex items-center gap-1.5 text-stone-400"><Info size={13} />{t.aiImageNote}</span>}
                          </span>
                        </div>

                        {/* Image Previews with individual X buttons */}
                        {form.imageFiles.length > 0 && (
                          <div className="flex flex-wrap gap-2.5 mt-2 max-h-40 overflow-y-auto p-2 bg-stone-950/5 rounded-xl border border-stone-950/5">
                            {form.imageFiles.map((file, idx) => {
                              const objectUrl = URL.createObjectURL(file);
                              return (
                                <div key={`${file.name}-${idx}`} className="relative w-16 h-16 rounded-xl overflow-hidden border border-stone-950/10 shadow-sm bg-white shrink-0">
                                  <img src={objectUrl} alt="Upload preview" className="w-full h-full object-cover" />
                                  <button
                                    type="button"
                                    onClick={() => removeFile(idx)}
                                    className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow transition-colors flex items-center justify-center animate-pulse"
                                    aria-label="Remove photo"
                                  >
                                    <X size={10} className="w-2.5 h-2.5" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                    <label>
                      <span className={labelClass}>{t.insideJokes}</span>
                      <textarea
                        className={`${inputClass} min-h-28 resize-y`}
                        value={form.insideJokes}
                        onChange={(event) => updateField("insideJokes", event.target.value)}
                        placeholder={t.jokesPlaceholder}
                      />
                    </label>
                  </div>
                ) : null}

                {activeStep === 3 ? (
                  <div className="grid gap-4">
                    <label>
                      <span className={labelClass}>{t.passcode}</span>
                      <div className="relative">
                        <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
                        <input
                          className={`${inputClass} pl-12`}
                          value={form.passcode}
                          onChange={(event) => updateField("passcode", event.target.value)}
                          placeholder={t.passcodePlaceholder}
                        />
                      </div>
                    </label>
                    <div className="rounded-2xl border border-white/50 bg-white/38 p-4 text-sm leading-6 text-stone-700">
                      {t.passcodeHelp}
                    </div>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
            </div>
            {/* END scrollable area */}

            {/* Sticky footer — always visible */}
            <div className="flex-shrink-0 border-t border-white/30 bg-white/20 px-5 pb-5 pt-4 backdrop-blur-sm sm:px-7">
              {error ? (
                <p className="mb-4 rounded-2xl bg-red-100 px-4 py-3 text-sm font-bold text-red-700">{error}</p>
              ) : null}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={previousStep}
                disabled={activeStep === 0}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-900/10 bg-white/48 px-5 py-3 font-bold text-stone-800 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={18} />
                {t.back}
              </button>
              {activeStep === stepCount - 1 ? (
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e85d4f] px-6 py-3 font-black text-white shadow-glow transition hover:bg-[#d94a3e]"
                >
                  <Sparkles size={18} />
                  {submitting ? t.generating : t.generate}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={nextStep}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-950 px-6 py-3 font-black text-white transition hover:bg-stone-800"
                >
                  {t.next}
                  <ArrowRight size={18} />
                </button>
              )}
            </div>
            </div>
            {/* END sticky footer */}
              </div>
            )}
          </motion.form>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default MultiStepForm;
