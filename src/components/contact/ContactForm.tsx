"use client";

import { useState, FormEvent } from "react";
import { motion, Variants } from "framer-motion";
import { theme } from "@/lib/theme";

type FormState = "idle" | "submitting" | "success";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  background: theme.metalDark,
  border: `1px solid ${theme.metal}`,
  borderRadius: "6px",
  color: theme.paper,
  fontSize: "14px",
  fontFamily: "var(--font-body)",
  outline: "none",
  transition: "border-color 200ms, box-shadow 200ms",
};

// Applied via onFocus/onBlur below so the ember focus ring matches the
// rest of the site's :focus-visible treatment instead of the browser default.
const focusRing = `0 0 0 3px ${theme.emberDeep}, 0 0 0 1px ${theme.ember}`;

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: `${theme.paper}99`,
  marginBottom: "6px",
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  },
};

import { submitContactForm } from "@/app/actions";

export default function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    const formData = new FormData(e.currentTarget);
    const result = await submitContactForm(formData);
    
    if (result.success) {
      setStatus("success");
    } else {
      setStatus("idle");
      alert("Failed to send message. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        className="pointer-events-auto flex flex-col items-center justify-center text-center"
        style={{
          width: "420px",
          padding: "48px 28px",
          background: `${theme.ink}E6`,
          border: `1px solid ${theme.metal}`,
          borderRadius: "14px",
          boxShadow: `0 20px 60px -20px ${theme.void}, 0 0 40px -10px ${theme.violet}33`,
        }}
      >
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-full"
          style={{ background: `${theme.ember}22`, border: `1px solid ${theme.ember}55` }}
        >
          <span style={{ color: theme.ember, fontSize: "20px" }}>✓</span>
        </div>
        <div style={{ color: theme.paper, fontSize: "18px", fontWeight: 600 }}>Message received</div>
        <div style={{ color: `${theme.paper}99`, fontSize: "13px", marginTop: "8px" }}>
          We&apos;ll be in touch shortly.
        </div>
      </div>
    );
  }

  return (
    <motion.form
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      onSubmit={handleSubmit}
      className="pointer-events-auto"
      style={{
        width: "420px",
        padding: "28px",
        background: `${theme.ink}E6`,
        border: `1px solid ${theme.metal}`,
        borderRadius: "10px",
        boxShadow: `0 20px 60px -20px ${theme.void}, 0 0 40px -10px ${theme.violet}33`,
        backdropFilter: "blur(6px)",
      }}
    >
      <motion.div
        variants={itemVariants}
        style={{
          fontSize: "11px",
          letterSpacing: "0.2em",
          color: `${theme.paper}80`,
          textTransform: "uppercase",
          marginBottom: "20px",
        }}
      >
        Start a project
      </motion.div>

      <motion.div variants={itemVariants} style={{ marginBottom: "16px" }}>
        <label style={{ ...labelStyle, fontFamily: "var(--font-mono)" }}>Name</label>
        <input
          required
          type="text"
          name="name"
          style={inputStyle}
          placeholder="Your name"
          onFocus={(e) => (e.currentTarget.style.boxShadow = focusRing)}
          onBlur={(e) => (e.currentTarget.style.boxShadow = "none")}
        />
      </motion.div>

      <motion.div variants={itemVariants} style={{ marginBottom: "16px" }}>
        <label style={{ ...labelStyle, fontFamily: "var(--font-mono)" }}>Email</label>
        <input
          required
          type="email"
          name="email"
          style={inputStyle}
          placeholder="you@company.com"
          onFocus={(e) => (e.currentTarget.style.boxShadow = focusRing)}
          onBlur={(e) => (e.currentTarget.style.boxShadow = "none")}
        />
      </motion.div>

      <motion.div variants={itemVariants} style={{ marginBottom: "16px" }}>
        <label style={{ ...labelStyle, fontFamily: "var(--font-mono)" }}>Budget</label>
        <select
          required
          name="budget"
          style={inputStyle}
          defaultValue=""
          onFocus={(e) => (e.currentTarget.style.boxShadow = focusRing)}
          onBlur={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          <option value="" disabled>
            Select a range
          </option>
          <option value="<10k">Under $10k</option>
          <option value="10k-50k">$10k – $50k</option>
          <option value="50k-150k">$50k – $150k</option>
          <option value="150k+">$150k+</option>
        </select>
      </motion.div>

      <motion.div variants={itemVariants} style={{ marginBottom: "22px" }}>
        <label style={{ ...labelStyle, fontFamily: "var(--font-mono)" }}>Message</label>
        <textarea
          required
          name="message"
          rows={4}
          style={{ ...inputStyle, resize: "none" }}
          placeholder="Tell us about your project"
          onFocus={(e) => (e.currentTarget.style.boxShadow = focusRing)}
          onBlur={(e) => (e.currentTarget.style.boxShadow = "none")}
        />
      </motion.div>

      <motion.button
        variants={itemVariants}
        type="submit"
        disabled={status === "submitting"}
        className="w-full transition-colors duration-300"
        style={{
          padding: "13px",
          borderRadius: "6px",
          background: status === "submitting" ? theme.metal : theme.ember,
          color: status === "submitting" ? `${theme.paper}99` : theme.void,
          fontSize: "13px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          fontWeight: 600,
          border: "none",
          cursor: status === "submitting" ? "default" : "pointer",
        }}
      >
        {status === "submitting" ? "Sending..." : "Send message"}
      </motion.button>
    </motion.form>
  );
}
