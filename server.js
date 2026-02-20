const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config(); // Added for Groq API key

const app = express();
app.use(cors());
app.use(express.json());

/* =========================================================
   TEST CASE GENERATION ENDPOINT
========================================================= */
app.post("/generate", async (req, res) => {
  const { requirement, templateType } = req.body;

  if (!requirement) {
    return res.status(400).json({ error: "Requirement is required" });
  }

  let templatePrompt = "";

  switch (templateType) {
    case "functional":
      templatePrompt = `
Generate detailed functional test cases including:
- Happy path scenarios
- Alternate flows
- Input validation
- Business logic verification
`;
      break;

    case "security":
      templatePrompt = `
Generate security-focused test cases including:
- SQL Injection
- Cross-site scripting (XSS)
- Authentication bypass
- Authorization checks
- Brute-force attempts
`;
      break;

    case "api":
      templatePrompt = `
Generate API test cases including:
- Status code validation
- Request/response schema validation
- Negative payload testing
- Authentication and token validation
- Rate limiting scenarios
`;
      break;

    case "accessibility":
      templatePrompt = `
Generate accessibility test cases including:
- Screen reader compatibility
- Keyboard navigation
- ARIA labels validation
- Color contrast verification
`;
      break;

    case "performance":
      templatePrompt = `
Generate performance testing scenarios including:
- Load testing
- Stress testing
- Spike testing
- Response time validation
`;
      break;

    case "regression":
      templatePrompt = `
Generate regression test cases covering:
- Core features
- Previously fixed bugs
- Integration flows
`;
      break;

    case "smoke":
      templatePrompt = `
Generate smoke test scenarios validating:
- Critical workflows
- Application startup
- Core functionality health
`;
      break;

    case "mobile":
      templatePrompt = `
Generate mobile testing scenarios including:
- Screen size variations
- Orientation changes
- Touch gesture validation
- OS compatibility
`;
      break;

    case "database":
      templatePrompt = `
Generate database validation test cases including:
- CRUD operations
- Data integrity checks
- Constraint validation
- Transaction rollback scenarios
`;
      break;

    case "microservices":
      templatePrompt = `
Generate microservices testing scenarios including:
- Service-to-service communication
- API contract validation
- Failure handling
- Circuit breaker scenarios
`;
      break;

    default:
      templatePrompt = `
Generate comprehensive functional test cases.
`;
  }

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "You are a Senior QA Architect." },
          {
            role: "user",
            content: `
${templatePrompt}

Requirement:
${requirement}

Provide structured and professional test cases with:
- Test Case ID
- Title
- Steps
- Expected Result
`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({ result: response.data.choices[0].message.content });

  } catch (error) {
    console.error("Groq Error (Test Cases):", error.response?.data || error.message);
    res.status(500).json({ error: "Error generating test cases from Groq" });
  }
});

/* =========================================================
   AUTOMATION SCRIPT GENERATION ENDPOINT
========================================================= */
app.post("/generate-script", async (req, res) => {
  const { testCases, framework } = req.body;

  if (!testCases) {
    return res.status(400).json({ error: "Test cases are required" });
  }

  let frameworkPrompt = "";

  switch (framework) {

 /* =========================
       Selenium + Java (TestNG)
    ========================== */
    case "selenium-java":
      frameworkPrompt = `
Generate Selenium automation framework using Java and TestNG.

Requirements:
- Use Page Object Model (POM) structure
- Separate:
    1. Page Class
    2. Test Class
- Use proper WebDriver setup
- Use @Test annotation
- Use assertions
- Clean professional structure
- Industry standard best practices
`;
      break;

    /* =========================
       Selenium + Python (Pytest)
    ========================== */
    case "selenium-python":
      frameworkPrompt = `
Generate Selenium automation framework using Python and Pytest.

Requirements:
- Use Page Object Model (POM)
- Separate:
    1. Page class
    2. Test file
- Use proper WebDriver setup
- Use pytest structure
- Use assertions
- Professional clean structure
`;
      break;

    /* =========================
       Cypress
    ========================== */
    case "cypress":
      frameworkPrompt = `
Generate Cypress automation framework.

Requirements:
- Use Page Object Model pattern
- Separate:
    1. Page class file
    2. Test spec file
- Use describe() and it()
- Use cy.visit(), cy.get()
- Use proper assertions
- Clean reusable structure
- Production-ready code
`;
      break;

    /* =========================
       Playwright + TypeScript
    ========================== */
    case "playwright-ts":
      frameworkPrompt = `
Generate Playwright automation framework using TypeScript.

Requirements:
- Use @playwright/test
- Use modern Playwright Test syntax
- Use Page Object Model (POM)
- Separate:
    1. Page class
    2. Test spec file
- Use async/await
- Use expect() properly
- DO NOT manually launch browser
- Production-ready structure
`;
      break;

    /* =========================
       Playwright + JavaScript
    ========================== */
    case "playwright-js":
      frameworkPrompt = `
Generate Playwright automation framework using JavaScript.

Requirements:
- Use @playwright/test
- Use modern Playwright Test syntax
- Use Page Object Model (POM)
- Separate:
    1. Page class file
    2. Test file
- Use async/await
- Use await expect()
- DO NOT manually launch chromium
- DO NOT use page.launch()
- Clean professional structure
`;
      break;

    /* =========================
       Playwright + Python
    ========================== */
    case "playwright-python":
      frameworkPrompt = `
Generate Playwright automation framework using Python.

Requirements:
- Use pytest-playwright
- Use Page Object Model
- Separate:
    1. Page class
    2. Test file
- Use async structure if required
- Clean reusable code
- Production-ready structure
`;
      break;

    /* =========================
       Protractor
    ========================== */
    case "protractor":
      frameworkPrompt = `
Generate Protractor automation framework.

Requirements:
- Use Page Object Model (POM)
- Separate:
    1. Page object file
    2. Test spec file
- Use Jasmine syntax (describe, it)
- Use element(), by(), browser.get()
- Professional structure
`;
      break;

    default:
      frameworkPrompt = `
Generate professional automation framework using Page Object Model structure.
Separate page class and test class.
`;
  }

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "You are a Senior Automation Architect." },
          {
            role: "user",
            content: `
${frameworkPrompt}

Convert the following test cases into a complete automation framework:

${testCases}

Ensure:
- Proper folder structure
- Clear comments
- Reusable methods
- Industry best practices
`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({ script: response.data.choices[0].message.content });

  } catch (error) {
    console.error("Groq Error (Script):", error.response?.data || error.message);
    res.status(500).json({ error: "Error generating automation script" });
  }
});

/* ========================================================= */

// app.listen(5000, () => {
//   console.log("Backend Server is running on port 5000");

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend Server is running on port ${PORT}`);
});
