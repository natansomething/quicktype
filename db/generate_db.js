// This code takes the data from src/ and reformats it for the purposes of this project


const data = require('./testdb.json');
const wordDb = data.words;

console.log(wordDb);


//saving the db
const fs = require('fs');
fs.writeFileSync('./db/generateddbs/db1.json', JSON.stringify(wordDb, null, 2));
