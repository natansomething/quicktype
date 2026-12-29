// This code takes the data from src/ and reformats it for the purposes of this project

//FETCHING DATA
const fs = require('fs');
const freqlist = fs.readFileSync('./db/src/freqlistShort.txt', 'utf8');
const freqListArr = freqlist.split("\n");
//console.log(freqlist);
const mandef = fs.readFileSync('./db/src/manuallydefined.txt', 'utf8');
//console.log(mandef);

//const data = require('./testdb.json');
//const wordDb = data.words;
//console.log(wordDb);


//CREATING THE DATA STRUCTURE
let newDb = [];
for (let idx = 0; idx < freqListArr.length; idx++) {
  let currWord = new Object();
  let currEntry = freqListArr[idx].split(" ");
  currWord.full = currEntry[0].trim();
  currWord.idx = idx;
  //find the -ing form
  for (let idx2 = 0; idx2 < currEntry.length; idx2++) {
    if (currEntry[idx2].slice(-3) == "ing") {
      currWord.ing = currEntry[idx2];
    }
  }

  newDb.push(currWord);
}

let definitions = mandef.split("\n");
definitions = definitions.filter(item => {return !item.includes("//") && (item.length != 0)});
//Finding codes for each word
let existingCodes = mandef; //manually defined codes are taken by default
for (let idx = 0; idx < freqListArr.length; idx++) {
  currWord = newDb[idx].full;

  //first check if the code is manually defined
  matchingLine = definitions.find((value, index, array) => {return array[index].includes(`${currWord.trim()}|`)});
  //console.log(currWord);
  //console.log(matchingLine);
  //console.log(idx);
  //console.log("-----------");
  if (matchingLine !== undefined) {
    newDb[idx].code = matchingLine.split("|")[1].trim();
  } else {
    //otherwise asign code according to the algorithm
    //BETA VERSION: asign the shortest possible unique code based on the initial letters
    for (let size = 1; size < currWord.length + 1; size++) {
      if (!existingCodes.includes(`|${currWord.slice(0, size)}`)) {
        newDb[idx].code = currWord.slice(0, size).trim();
        existingCodes = existingCodes + `\n${currWord}|${currWord.slice(0, size)}`;
        //console.log(newDb[idx]);
        break;
      } 
    }
  }
   


}


//saving the db
fs.writeFileSync('./db/generateddbs/db1.json', JSON.stringify(newDb, null, 2));
