// Import dependencies
const express = require('express');
const axios = require('axios');

// Initialize app
const app = express();
const PORT = process.env.PORT || 3000;

// Define the /me endpoint
app.get('/me', async (req, res) => {
  try {
    // Fetch a random cat fact
    const response = await axios.get('https://catfact.ninja/fact', { timeout: 5000 });
    const catFact = response.data.fact;

    // Build your profile data
    const data = {
      status: "success",
      user: {
        email: "jerryofugbudie@gmail.com",   // email
        name: "Jerry Ofugbudie",            // full name
        stack: "Node.js/Express"            // backend stack
      },
      timestamp: new Date().toISOString(),  // dynamic UTC timestamp
      fact: catFact                         // random cat fact
    };

    // Send JSON response
    res.status(200).json(data);

  } catch (error) {
    // Handle API failure
    console.error("Error fetching cat fact:", error.message);

    res.status(500).json({
      status: "error",
      message: "Failed to fetch cat fact. Please try again later.",
      timestamp: new Date().toISOString()
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
