const mysql = require('mysql2');
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Manya2004',
    database: 'fullstack',
});
module.exports = pool.promise();