import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import binaryExtensions from "binary-extensions";
import fetch from "node-fetch";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// view engine ejs
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files (CSS, images)
app.use(express.static(path.join(__dirname, "public")));

// small slice of extensions from npm package (helper)
const sampleBinaryExts = binaryExtensions.slice(0, 30);
const totalBinaryExts = binaryExtensions.length;

// Routes
// Overview (includes advice web api)
app.get("/", async (req, res) => {
  let adviceText = null;

  try {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();
    adviceText = data.slip.advice;
  } catch (err) {
    console.error("Error fetching advice:", err);
  }

  res.render("index", {
    currentPage: "overview",
    advice: adviceText
  });
});

// Binary Analysis page
app.get("/analysis", (req, res) => {
  res.render("analysis", {
    currentPage: "analysis",
  });
});

// Design & Wireframes
app.get("/design", (req, res) => {
  res.render("design", {
    currentPage: "design"
  });
});


//tech stack apge
app.get("/stack", (req, res) => {
  res.render("stack", { 
    currentPage: "stack" 
});
});

//extension page (npm package)
app.get("/extensions", (req, res) => {
  res.render("extensions", {
    currentPage: "extensions",
    sampleExts: sampleBinaryExts,
    totalExts: totalBinaryExts
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
