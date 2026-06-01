const localDatabase = require('./database.json');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { Pool } = require('pg');
const multer = require('multer');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const upload = multer({ storage: multer.memoryStorage() });

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    connectionString: process.env.DATABASE_URL, 
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

pool.connect()
    .then(() => {
        console.log("connected to pgsql!");
        return pool.query(`
            CREATE TABLE IF NOT EXISTS scans (
                id SERIAL PRIMARY KEY,
                timestamp TEXT ,
                score REAL,
                matching_sequences INTEGER
            );
        `);     
    })
    .catch(err => console.error("Error connecting to PostgreSQL", err));

// ==========================================
// ROUTE 1: RAW TEXT SCANNER
// ==========================================
app.post('/api/check', async (req, res) => {
    const userText = req.body.text;
    if (!userText) {
        return res.status(400).json({ error: 'No text provided' });
    }

    try {
        console.log("1:- recieved text...");

        /* ================= EDEN AI (COMMENTED OUT FOR LATER) =================
        const aiResponse = await axios.post("https://api.edenai.run/v3/universal-ai", {
            model: "text/plagia_detection/winstonai",
            input: { text: userText }
        }, {
            headers: { authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNDA3YjlkYjctZDFmYi00NTNjLThiNzMtMjBiMGM3NzFjOWVmIiwidHlwZSI6ImFwaV90b2tlbiJ9.JrYx2NKQlbQ90XtiuUEV_F7amiAajgnfNEPUXIqLOTQ`,
                    "Content-Type": "application/json" }
        });
        const providerData = aiResponse.data.winstonai || aiResponse.data;
        const engineResult = {
            plagiarism_score: Math.round(providerData.plagia_score * 100) || 0, 
            total_matching_sequences: providerData.items ? providerData.items.length : 0 
        };
        ====================================================================== */

        // ================= CUSTOM LOCAL NLP ENGINE =================
        console.log("2:- API bypassed. Routing to Custom Local NLP Engine...");

        const userWords = new Set(userText.toLowerCase().match(/\w+/g) || []);
        let highestScore = 0;

        for (let reference of localDatabase) {
            const referenceWords = new Set(reference.toLowerCase().match(/\w+/g) || []);
            const intersection = new Set([...userWords].filter(x => referenceWords.has(x)));
            const union = new Set([...userWords, ...referenceWords]);
            const score = union.size === 0 ? 0 : (intersection.size / union.size) * 100;
            if (score > highestScore) highestScore = score;
        }

        const engineResult = {
            plagiarism_score: Math.round(highestScore), 
            total_matching_sequences: userWords.size 
        };
        // ===========================================================

        const timestamp = new Date().toLocaleString();
        const sqlCommand =`INSERT INTO scans (timestamp, score, matching_sequences) VALUES ($1, $2, $3) RETURNING id`;
        const dbResult = await pool.query(sqlCommand, [timestamp, engineResult.plagiarism_score, engineResult.total_matching_sequences]);
        console.log(`3:- Math completed locally , saved to database... Row ID : ${dbResult.rows[0].id}`);

        res.json(engineResult);
    } catch (error) {
        console.error("Error communicating with AI :(", error.message);
        res.status(500).json({ error: 'Error processing request' });
    }
});


// ==========================================
// ROUTE 2: FILE UPLOAD SCANNER
// ==========================================
app.post('/api/check-file', upload.single('file'), async (req, res) => {
    const fileObject = req.file;
    if (!fileObject) {
        return res.status(400).json({ error: 'No file uploaded yet' });
    }
    try {
        console.log(`\n----New Scan----`);
        console.log(`1:- Recieved file: ${fileObject.originalname} | Size: ${fileObject.size} bytes`);

        let extractedText = "";

        if (fileObject.mimetype === 'application/pdf') {
            console.log("Opening PDF...");
            const { PDFParse } = require('pdf-parse');
            const parser = new PDFParse({ data: fileObject.buffer });
            const pdfData = await parser.getText();
            extractedText = pdfData.text;
            await parser.destroy();
        } else if (fileObject.originalname.endsWith('.docx')) {
            console.log("Opening DOCX...");
            const docxData = await mammoth.extractRawText({ buffer: fileObject.buffer });
            extractedText = docxData.value;
        } else {
            console.log("Opening text file...");
            extractedText = fileObject.buffer.toString('utf-8');
        }

        /* ================= EDEN AI (COMMENTED OUT FOR LATER) =================
        console.log("2:- File cracked open! Forwarding to Enterprise AI...");
        const aiResponse = await axios.post("https://api.edenai.run/v3/universal-ai", {
            model: "text/plagia_detection/winstonai",
            input: { text: extractedText }
        }, {
            headers: {
                authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNDA3YjlkYjctZDFmYi00NTNjLThiNzMtMjBiMGM3NzFjOWVmIiwidHlwZSI6ImFwaV90b2tlbiJ9.JrYx2NKQlbQ90XtiuUEV_F7amiAajgnfNEPUXIqLOTQ`, 
                "Content-Type": "application/json" }
        });
        const providerData = aiResponse.data.winstonai || aiResponse.data;
        const engineResult = {
            plagiarism_score: Math.round(providerData.plagia_score * 100), 
            total_matching_sequences: providerData.items ? providerData.items.length : 0 
        };
        ====================================================================== */

        // ================= CUSTOM LOCAL NLP ENGINE =================
        console.log("2:- API bypassed. Routing to Custom Local NLP Engine...");

        const userWords = new Set(extractedText.toLowerCase().match(/\w+/g) || []);
        let highestScore = 0;

        for (let reference of localDatabase) {
            const referenceWords = new Set(reference.toLowerCase().match(/\w+/g) || []);
            const intersection = new Set([...userWords].filter(x => referenceWords.has(x)));
            const union = new Set([...userWords, ...referenceWords]);
            const score = union.size === 0 ? 0 : (intersection.size / union.size) * 100;
            if (score > highestScore) highestScore = score;
        }

        const engineResult = {
            plagiarism_score: Math.round(highestScore), 
            total_matching_sequences: userWords.size 
        };
        // ===========================================================
        
        const timestamp = new Date().toLocaleString();
        const sqlCommand =`INSERT INTO scans (timestamp, score, matching_sequences) VALUES ($1, $2, $3) RETURNING id`;
        const dbResult = await pool.query(sqlCommand, [timestamp, engineResult.plagiarism_score, engineResult.total_matching_sequences]);
        console.log(`3:- Math completed locally , saved to database... Row ID : ${dbResult.rows[0].id}`);

        res.json(engineResult);
    } catch (error) {
        console.error("Error processing file:", error.message);
        res.status(500).json({ error: 'Error processing file' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Gateway running on port ${PORT}`);
});