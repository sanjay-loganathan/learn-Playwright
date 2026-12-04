1. What is CSV?
CSV stands for Comma-Separated Values.
2. What is CSV used for?
CSV is used to store data in rows and columns.
3. Installation
npm install csv-parse


4. Import CSV
import { parse } from "csv-parse/sync";
import fs from "fs";


5. Important Methods
Method / Option	Purpose
parse()	CSV data parse panna
fs.readFileSync()	CSV file read panna
columns: true	First row heading-ah edukkum
skip_empty_lines: true	Empty lines skip pannum
skip_records_with_empty_values: true	Empty values irukkura records skip pannum

6. Important Points
1. CSV is used to store test data.
2. CSV file extension is .csv.
3. csv-parse package CSV data read panna use aagum.
4. fs module file read panna use aagum.
5. CSV data-va Playwright automation-la use pannalam.