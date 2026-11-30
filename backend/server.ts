import express from "express";
import mysql from "mysql2/promise";
import { loadEnvFile } from "node:process";

const app = express();
app.use(express.json());

loadEnvFile("backend/.env");

app.get("/transactions", async (req, res) => {
    try {
        const [rows] = await db.execute("SELECT * FROM transactions");
        res.json(rows);
    }
    catch (error) {
        console.error("Fail to Fetch Data:", error);
        res.status(500).json({ message: "Failed to retrieve the item" });
    }

});

app.post("/transactions", async (req, res) => {

    const { id, name, amount, type, date } = req.body;

    if (typeof id !== "string" || typeof name !== "string" || !name.trim() ||
        typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0 ||
        (type !== "income" && type !== "expense") || typeof date !== "string"
    ) {
        return res.status(400).json({ message: "ข้อมูลไม่ถูกต้อง" });
    }
    try {
        await db.execute("INSERT INTO transactions( id,name,amount,type,date) VALUES(?,?,?,?,?)",
             [id,name.trim(),amount,type,date]
            );

        return res.status(201).json({message: "บันทึกสำเร็จ"})
    }
    catch (error) {
        console.error("Fail to Collect Data:", error);
        res.status(500).json({ message: "Failed to Collect the item" });
    }

});


const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});

app.listen(8002, () => {
    console.log("Server already working!!!!");
})