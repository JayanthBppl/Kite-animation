import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const removeBgController = async (req, res) => {
  const { image } = req.body; // full base64
  const apiKey = process.env.REMOVE_BG_API_KEY;

  if (!apiKey) return res.status(500).json({ error: "Missing REMOVE_BG_API_KEY" });
  if (!image) return res.status(400).json({ error: "No image provided" });

  try {
    const base64Image = image.replace(/^data:image\/\w+;base64,/, "");

    const formData = new FormData();
    formData.append("image_file_b64", base64Image);
    formData.append("size", "auto");
    formData.append("format", "png");

    const response = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: {
        "X-Api-Key": apiKey,
      },
      body: formData,
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("remove.bg API error:", text);
      return res.status(400).json({ error: "Remove.bg API failed" });
    }

    const buffer = await response.arrayBuffer();
    const base64Result = `data:image/png;base64,${Buffer.from(buffer).toString("base64")}`;
    res.json({ image: base64Result });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Server error while removing background" });
  }
};

export default removeBgController;
