const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/me", async (req, res) => {
  try {
    const response = await axios.get("https://catfact.ninja/fact");

    const data = {
      status: "success",
      user: {
        email: "godisfaithful909@gmail.com",
        name: "Faithful Guobadia",
        stack: "Node.js/Express"
      },
      timestamp: new Date().toISOString(),
      fact: response.data.fact
    };

    res.json(data);
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch cat fact",
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
