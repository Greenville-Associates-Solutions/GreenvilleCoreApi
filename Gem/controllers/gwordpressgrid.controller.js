// Gem/controllers/gwordpressgrid.controller.js — port of analyticsgen4v5/GemControllers/WordpressRepost.cs (WordPressGridController).
// Not a CRUD entity - fans a grid post out to this app's internal WordPress web server nodes. No model needed.
const WEB_SERVER_NODES = [
  "https://10.144.0.152/fusionpro/w/rest/post/",
  "https://10.144.1.151/fusionpro/w/rest/post/",
  "https://10.144.2.151/fusionpro/w/rest/post/",
  "https://10.144.3.151/fusionpro/w/rest/post/"
];

exports.submitGridData = async (req, res) => {
  const gridNumber = Number(req.query.gridNumber);
  const textMessage = req.query.textMessage;
  const mediaUrl = req.query.mediaUrl;

  if (!gridNumber || gridNumber <= 0) {
    return res.status(400).json({ error: "Grid number must be a positive integer." });
  }

  if (!textMessage || !String(textMessage).trim() || String(textMessage).split(" ").length > 500) {
    return res.status(400).json({ error: "Text message must be between 1 and 500 words." });
  }

  const validExtensions = [".jpg", ".png", ".mp4", ".mov"];
  if (!mediaUrl || !String(mediaUrl).startsWith("http") || !validExtensions.some((ext) => mediaUrl.endsWith(ext))) {
    return res.status(400).json({ error: "Invalid media URL. Only .jpg, .png, .mp4, or .mov formats are allowed." });
  }

  const requestData = { gridNumber, textMessage, mediaUrl };

  const responses = await Promise.all(
    WEB_SERVER_NODES.map(async (webServer) => {
      try {
        const response = await fetch(webServer, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestData)
        });
        const result = await response.text();
        return { server: webServer, status: response.status, response: result };
      } catch (err) {
        return { server: webServer, status: "Failed", error: err.message };
      }
    })
  );

  res.json({ submittedGrid: requestData, webServerResponses: responses });
};
