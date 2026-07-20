"use server";

import fs from "fs";
import path from "path";

export async function submitContactForm(formData: FormData) {
  const name = formData.get("name")?.toString() || "";
  const email = formData.get("email")?.toString() || "";
  const budget = formData.get("budget")?.toString() || "";
  const message = formData.get("message")?.toString() || "";

  if (!name || !email || !message) {
    throw new Error("Missing required fields");
  }

  const submission = {
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
    name,
    email,
    budget,
    message,
  };

  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "submissions.json");
    
    // Ensure data directory exists
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    let existingData = [];
    if (fs.existsSync(filePath)) {
      const fileData = fs.readFileSync(filePath, "utf-8");
      existingData = JSON.parse(fileData);
    }

    existingData.push(submission);
    fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));

    return { success: true };
  } catch (err) {
    console.error("Error saving form submission:", err);
    return { success: false, error: "Failed to save data" };
  }
}
