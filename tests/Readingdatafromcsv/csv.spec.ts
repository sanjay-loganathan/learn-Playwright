
import { test } from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from "fs";
import path from "path";

const csvdata = parse(
    fs.readFileSync(path.resolve(__dirname, "../../testdata/userinfo.csv"), "utf-8"),
    {
        columns: true,
        skip_empty_lines: true,
        skip_records_with_empty_values: true
    }
);

test("Reading data from CSV", async ({ page }) => {

    console.log("CSV Data:", csvdata);

    console.log("First Row:", csvdata[2]);

});
