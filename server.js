const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// ให้บริการไฟล์ Static จากโฟลเดอร์ 'public'
app.use(express.static(path.join(__dirname, 'public')));

// API Endpoint สำหรับดึงข้อมูลไปแสดงที่ Dashboard (จำลองข้อมูลจาก Database)
app.get('/api/dashboard-data', (req, res) => {
    const data = {
        waterRequirement: 125, // ลิตร/ต้น
        ndviValue: 0.78,
        riskZones: 2,
        chartData: [112, 118, 125, 135, 120, 115, 108],
        updateTime: new Date().toLocaleString('th-TH')
    };
    res.json(data);
});

app.listen(PORT, () => {
    console.log(`AgriVision Server is running at http://localhost:${PORT}`);
});
