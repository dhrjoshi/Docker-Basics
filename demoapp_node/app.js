const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'host.docker.internal',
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

function showNames() {
    const showAllNamesQuery = `SELECT name FROM character_names`;

    connection.query(showAllNamesQuery, (err, results) => {
        if (err) {
            console.log("Error fetching names:", err.message);
        } else {
            if (results.length === 0) {
                console.log("No names found in database.");
            } else {
                console.log("Names in database:");
                results.forEach((row, index) => {
                    console.log(`${index + 1}. ${row.name}`);
                });
            }
        }
        connection.end();
    });
}

// Run based on argument
if (action === "add" && name) {
    addName(name);
} else if (action === "delete" && name) {
    deleteName(name);
} else if(action === "print") {
    showNames();
}
else {
    connection.end();
}