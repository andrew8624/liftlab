const path = require("path");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

const publicDir = path.join(__dirname, "public");

app.use(express.static(publicDir, { etag: false, lastModified: false, setHeaders: (res) => { res.setHeader("Cache-Control", "no-store"); } }));

app.get("/", (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
