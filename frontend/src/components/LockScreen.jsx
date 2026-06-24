import { useState } from "react";
import { motion } from "framer-motion";
import { LockKeyhole, Sparkles } from "lucide-react";

const LockScreen = ({ senderName = "Ashish", recipientName = "you", onUnlock, loading, error }) => {
  const [passcode, setPasscode] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onUnlock(passcode);
  };

  return (
    <main className="noise grid min-h-screen place-items-center px-4 py-10 text-stone-950">
      <motion.form
        onSubmit={handleSubmit}
        className="glass-surface w-full max-w-xl rounded-[1.8rem] p-6 text-center sm:p-8"
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-stone-950 text-white shadow-glow">
          <LockKeyhole size={25} />
        </div>
        <p className="mb-3 text-xs font-black uppercase tracking-[0.26em] text-[#e85d4f]">Secret surprise</p>
        <h1 className="text-3xl font-black leading-tight text-stone-950 sm:text-5xl">
          {senderName} has sent {recipientName} a secret surprise.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-stone-700">
          Enter your special password to unlock the wish page.
        </p>

        <div className="mt-8 text-left">
          <label className="mb-2 block text-sm font-bold text-stone-800" htmlFor="passcode">
            Secret passcode
          </label>
          <input
            id="passcode"
            className="field text-center text-lg font-bold"
            value={passcode}
            onChange={(event) => setPasscode(event.target.value)}
            placeholder="nickname, date, or secret word"
            autoComplete="off"
          />
        </div>

        {error ? <p className="mt-4 rounded-2xl bg-red-100 px-4 py-3 text-sm font-bold text-red-700">{error}</p> : null}

        <button
          type="submit"
          disabled={loading || !passcode.trim()}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e85d4f] px-6 py-4 font-black text-white shadow-glow transition hover:bg-[#d94a3e] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Sparkles size={18} />
          {loading ? "Unlocking..." : "Unlock Memory"}
        </button>
      </motion.form>
    </main>
  );
};

export default LockScreen;
