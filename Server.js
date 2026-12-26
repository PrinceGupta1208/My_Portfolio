
const express = require("express");
const nodemailer = require("nodemailer");
require("dotenv").config();
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// GET API
app.get("/", (req, res) => {
    res.send("My Portfolio Backend is Running!");
});

// POST API
app.post("/contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `Portfolio Contact: ${subject}`,
            text: `Name: ${name}

Email: ${email}

Subject: ${subject}

Message:
${message}`
        };

        await transporter.sendMail(mailOptions);

        res.status(200).send("Message sent successfully!");

    } catch (error) {
        console.error("Email sending error:", error.message);
        res.status(500).send("Unable to send message.");
    }
});

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
