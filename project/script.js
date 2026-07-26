const API_KEY = "PASTE_YOUR_GROQ_API_KEY_HERE";

const analyzeBtn = document.getElementById("analyzeBtn");

analyzeBtn.addEventListener("click", analyzeReport);

async function analyzeReport() {
    const patientName = document.getElementById("patientName").value.trim();
    const report = document.getElementById("report").value.trim();

    const loading = document.getElementById("loading");
    const result = document.getElementById("result");
    const output = document.getElementById("output");

    if (!patientName || !report) {
        alert("Please fill all fields.");
        return;
    }

    if (API_KEY === "PASTE_YOUR_GROQ_API_KEY_HERE") {
        alert("Please add your Groq API Key in script.js before running the project.");
        return;
    }

    loading.style.display = "block";
    result.style.display = "block";
    output.innerHTML = "⏳ AI is analyzing your report...";

    const prompt = `
You are an AI Health Report Analyzer.

Patient Name: ${patientName}

Health Report:
${report}

Analyze the report and respond in simple English.

Return in this format:

🩺 Overall Health Score: __/100

✅ Normal Values
- ...

⚠️ Abnormal Values
- ...

🧾 Possible Reasons
- ...

🥗 Diet Recommendations
- ...

🏃 Exercise Recommendations
- ...

💡 Health Suggestions
- ...

⚠️ Disclaimer:
This is only an AI-generated explanation and not a medical diagnosis.
`;

    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 1000
            })
        });

        const data = await response.json();

        loading.style.display = "none";

        if (!response.ok) {
            output.innerHTML = `
                <h3>API Error (${response.status})</h3>
                <pre>${JSON.stringify(data, null, 2)}</pre>
            `;
            return;
        }

        result.style.display = "block";
        output.innerHTML = data.choices[0].message.content.replace(/\n/g, "<br>");

    } catch (error) {
        loading.style.display = "none";
        result.style.display = "block";

        output.innerHTML = `
            <h3>Network Error</h3>
            <p>${error.message}</p>
        `;

        console.error(error);
    }
}