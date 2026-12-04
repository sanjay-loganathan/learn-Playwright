1. setInputFiles()
Used to upload a file through an HTML file input.

Syntax:
await page.locator('input[type="file"]').setInputFiles('file_path');


2. Single File Upload
Upload one file at a time.
await page.locator('#uploadFile')
    .setInputFiles('download/error-context.md');


3. Multiple File Upload
Multiple files can be uploaded using an array of file paths.
await page.locator('#uploadFile').setInputFiles([
    'download/error-context.md',
    'download/ATS_Format_Checker_Guide.pdf'
]);


Important: Multiple file upload works only if the HTML input supports multiple. If it doesn't support multiple files, Playwright throws:

Non-multiple file input can only accept single file
4. Clear Uploaded Files
To remove the selected files from the input:
await page.locator('#uploadFile').setInputFiles([]);

6. Key Points
- setInputFiles() → upload file
- Single file → provide one file path
- Multiple files → provide array of file paths
- setInputFiles([]) → clear selected file(s)
- HTML multiple attribute → required for multi-file upload