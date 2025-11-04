import path from "path";
import express from "express";
import { fileURLToPath } from "url"; // ✅ ADD THIS LINE

const app = express();

// ✅ Define __filename and __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static("build"));
app.use(express.static(path.join(__dirname, "build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

const port = process.env.PORT || 6789;
app.listen(port, () => {
  console.log(`Server is live on port ${port}`);
});
