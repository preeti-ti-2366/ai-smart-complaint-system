const axios = require("axios");

const analyzeComplaint = async (req, res) => {
  try {
    const { description, category } = req.body;

    const prompt = `
You are an AI complaint analyzer.

Analyze this complaint and return:

1. Priority
2. Responsible Department
3. Complaint Summary
4. Automatic Response Message

Complaint Category: ${category}

Complaint Description:
${description}

Return response ONLY in this format:

Priority: ...
Department: ...
Summary: ...
Response: ...
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }
    );

    const aiText =
      response.data.candidates[0].content.parts[0].text;

    res.status(200).json({
      analysis: aiText,
    });
  } catch (error) {
    console.log(error.response?.data || error.message);

    // Fallback intelligent system
    const description =
      req.body.description?.toLowerCase() || "";

    let priority = "Medium";
    let department = "General Department";

    if (
      description.includes("electricity") ||
      description.includes("fire")
    ) {
      priority = "High";
      department = "Electricity Department";
    } else if (
      description.includes("water")
    ) {
      department = "Water Department";
    } else if (
      description.includes("garbage")
    ) {
      department = "Sanitation Department";
    }

    res.status(200).json({
      analysis: `
Priority: ${priority}
Department: ${department}
Summary: Complaint requires attention.
Response: Your complaint has been registered successfully.
      `,
      fallback: true,
    });
  }
};

module.exports = {
  analyzeComplaint,
};