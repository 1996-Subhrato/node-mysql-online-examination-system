let mysql = require("mysql");

/* database connection */
let connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "system",
  database: "node_online_examination",
  port: 3306,
});

connection.connect((error) => {
  if (error) {
    console.log(error.message);
  } else {
    // console.log("database connected");
  }
});

/* database connection (end) */
module.exports = connection;
