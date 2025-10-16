const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

// your personal info
const userProfile = {
  email: "jerryofugbudie@gmail.com",
  name: "Jerry Ofugbudie",
  stack: "Node.js/Express"
};

// the /me endpoint
app.get("/me", async (req, res) => {
  try {
    const response = await axios.get("https://catfact.ninja/fact", { timeout: 5000 });
    const catFact = response.data.fact;

    res.status(200).json({
      status: "success",
      user: userProfile,
      timestamp: new Date().toISOString(),
      fact: catFact
    });
  } catch (error) {
    console.error("Error fetching cat fact:", error.message);

    res.status(200).json({
      status: "success",
      user: userProfile,
      timestamp: new Date().toISOString(),
      fact: "Could not fetch cat fact at the moment, but cats are awesome!"
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
