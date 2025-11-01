# Resume Setup Instructions

## Current Issue

Your `resume.pdf` file in the `public` folder is currently a text file (not a valid PDF). For the download to work properly, you need to replace it with an actual PDF file.

## Steps to Fix:

### Option 1: Convert Your Resume to PDF

1. **Create your resume** using:
   - Microsoft Word → Save as PDF
   - Google Docs → File → Download → PDF
   - Online PDF converter
   - LaTeX (if you use it)

2. **Name the file** `resume.pdf` (exactly)

3. **Place it in the `public` folder**:
   ```
   public/
     └── resume.pdf  ← Your actual PDF file here
   ```

4. **Replace the existing file** if asked

### Option 2: Use an Online Resume Template

1. Download a resume template as PDF
2. Fill it with your information
3. Save as `resume.pdf`
4. Place in `public` folder

## File Requirements:

- ✅ File name must be exactly `resume.pdf`
- ✅ Must be a valid PDF file (not a text file)
- ✅ Should be in the `public` folder (not `src`)
- ✅ The file will be downloaded as `Malik_Mohammed_Resume.pdf`

## Testing:

After adding your PDF:
1. Start the dev server: `npm run dev`
2. Click the "Download Resume" button
3. The PDF should download automatically

## Troubleshooting:

**If download still doesn't work:**
- Make sure the file is in `public/resume.pdf`
- Check the browser console for errors
- Verify the file is a valid PDF (open it in a PDF viewer)
- Try clearing browser cache
- Restart the dev server after adding the file

## Note:

The resume download button is available in:
- Hero section (top of page)
- Contact section (bottom of page)

Both buttons will download the same resume file.
