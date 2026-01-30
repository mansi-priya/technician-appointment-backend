const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Your MySQL username
    password: 'mansi_sql123', // Your MySQL password
    database: ' TECHNICIAN' // Your Database name
});

// Full CRUD Support [cite: 26]
app.get('/appointments', (req, res) => {
    db.query("SELECT * FROM Technician_Appointment", (err, data) => {
        if (err) return res.status(500).send(err);
        res.json(data);
    });
});

app.post('/appointments', (req, res) => {
    const q = "INSERT INTO Technician_Appointment (technician_name, customer_name, service_type, appointment_date, appointment_time, location, service_charge, status, issue_description) VALUES (?)";
    const values = [
        req.body.technician_name, req.body.customer_name, req.body.service_type,
        req.body.appointment_date, req.body.appointment_time, req.body.location,
        req.body.service_charge, req.body.status, req.body.issue_description
    ];
    db.query(q, [values], (err, data) => {
        if (err) return res.status(500).send(err);
        res.json("Success");
    });
});

app.delete('/appointments/:id', (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM Technician_Appointment WHERE appointment_id = ?", [id], (err, data) => {
        if (err) return res.status(500).send(err);
        res.json("Deleted");
    });
});

app.listen(5000, () => console.log("Backend Running on port 5000"));