const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Konfigurasi Model & Persona (Education Bot)
const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash",
    systemInstruction: "Anda adalah EduBuddy, asisten belajar yang cerdas dan suportif. Gunakan gaya bahasa santai namun sopan. Jika menjelaskan konsep rumit, gunakan analogi yang mudah dipahami. Fokus pada bidang edukasi, teknologi, dan sains.",
});

app.post('/chat', async (req, res) => {
    const { prompt } = req.body;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        res.json({
            status: "success",
            botResponse: text
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Terjadi kesalahan pada server." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`EduBuddy AI berjalan di http://localhost:${PORT}`);
});