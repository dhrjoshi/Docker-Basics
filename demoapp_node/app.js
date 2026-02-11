const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'dhruv123',
    database: 'names'
});

// Connect to DB
connection.connect((err) => {
    if (err) {
        console.error("Connection failed:", err.message);
        return;
    }
    console.log("Connected to MySQL");
});

// Get command line arguments
const action = process.argv[2];   // add or delete
const name = process.argv[3];     // name value

function addName(name) {
    const addNameQuery = `INSERT INTO character_names (name) VALUES (?)`;

    connection.query(addNameQuery, [name], (err, result) => {
        if (err) {
            console.log("Error inserting:", err.message);
        } else {
            console.log("Name added successfully");
        }
        connection.end();
    });
}

function deleteName(name) {
    const deleteNameQuery = `DELETE FROM character_names WHERE name = ?`;

    connection.query(deleteNameQuery, [name], (err, result) => {
        if (err) {
            console.log("Error deleting:", err.message);
        } else {
            console.log("Name deleted successfully");
        }
        connection.end();
    });
}

// Run based on argument
if (action === "add" && name) {
    addName(name);
} else if (action === "delete" && name) {
    deleteName(name);
} else {
    connection.end();
}