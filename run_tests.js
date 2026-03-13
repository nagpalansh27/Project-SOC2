const JSZip = require('jszip');
const marked = require('marked');
const fs = require('fs');
const path = require('path');

const testCases = [
    { companyName: 'Acme Corp', cisoName: 'Wile E. Coyote', effectiveDate: '2026-03-10', cloudProvider: 'AWS', identityProvider: 'Okta', mdmSolution: 'Jamf', vcsProvider: 'GitHub' },
    { companyName: 'GlobalTech Solutions', cisoName: 'Jane Doe', effectiveDate: '2026-04-01', cloudProvider: 'GCP', identityProvider: 'Google Workspace', mdmSolution: 'Kandji', vcsProvider: 'GitLab' },
    { companyName: 'CyberShield InfoSec', cisoName: 'Alice Smith', effectiveDate: '2026-05-15', cloudProvider: 'Azure', identityProvider: 'Okta', mdmSolution: 'Intune', vcsProvider: 'Bitbucket' },
    { companyName: 'DataFlow Systems', cisoName: 'Bob Johnson', effectiveDate: '2026-06-20', cloudProvider: 'AWS', identityProvider: 'Google Workspace', mdmSolution: 'Jamf', vcsProvider: 'GitHub' },
    { companyName: 'Quantum Networking', cisoName: 'Eve Hacker', effectiveDate: '2026-07-30', cloudProvider: 'GCP', identityProvider: 'Okta', mdmSolution: 'Kandji', vcsProvider: 'GitLab' }
];

const templateDir = path.join(__dirname, 'website', 'templates');
const downloadDir = path.join(__dirname, 'Test_Downloads');

if (!fs.existsSync(downloadDir)) {
    fs.mkdirSync(downloadDir, { recursive: true });
}

const templateFiles = fs.readdirSync(templateDir).filter(f => f.endsWith('.md'));

async function generateZip(formData) {
    const zip = new JSZip();
    const folderName = `${formData.companyName.replace(/[^a-z0-9]/gi, '_')}_SOC2_Policies`;
    const rootFolder = zip.folder(folderName);

    for (const filename of templateFiles) {
        let markdownContent = fs.readFileSync(path.join(templateDir, filename), 'utf8');

        // Macro Replacement Logic (Exact same as frontend)
        markdownContent = markdownContent.replace(/\[COMPANY NAME\]/g, formData.companyName);
        markdownContent = markdownContent.replace(/\[DATE\]/g, formData.effectiveDate);
        markdownContent = markdownContent.replace(/\[CISO \/ CTO \/ Head of Security\]/g, formData.cisoName);
        markdownContent = markdownContent.replace(/\[CISO \/ Security Officer\]/g, formData.cisoName);
        markdownContent = markdownContent.replace(/\[CISO\]/g, formData.cisoName);
        markdownContent = markdownContent.replace(/\[OWNER\]/g, formData.cisoName);
        markdownContent = markdownContent.replace(/\[CTO \/ VP of Engineering\]/g, formData.cisoName);
        markdownContent = markdownContent.replace(/\[Incident Response Team Lead \/ CISO\]/g, formData.cisoName);
        markdownContent = markdownContent.replace(/\[CISO \/ Vendor Management Team\]/g, formData.cisoName);

        markdownContent = markdownContent.replace(/\[AWS \/ GCP\]/g, formData.cloudProvider);
        markdownContent = markdownContent.replace(/\[AWS \/ Google Cloud \/ Azure\]/g, formData.cloudProvider);
        markdownContent = markdownContent.replace(/\[AWS \/ GCP \/ Azure\]/g, formData.cloudProvider);
        markdownContent = markdownContent.replace(/\[Okta \/ Google Workspace\]/g, formData.identityProvider);
        markdownContent = markdownContent.replace(/\[Jamf \/ Kandji \/ Intune\]/g, formData.mdmSolution);
        markdownContent = markdownContent.replace(/\[GitHub \/ GitLab\]/g, formData.vcsProvider);
        markdownContent = markdownContent.replace(/\[GitHub \/ GitLab\/ Bitbucket\]/g, formData.vcsProvider);

        // Convert to HTML
        const htmlBody = marked.parse(markdownContent);
        const fullHtmlFile = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${filename.replace('.md', '').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} | ${formData.companyName}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        h1 { color: #0ea5e9; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px; }
        h2 { color: #1e293b; margin-top: 30px; }
        h3 { color: #475569; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; margin-bottom: 20px; }
        th, td { border: 1px solid #e2e8f0; padding: 12px; text-align: left; }
        th { background-color: #f8fafc; font-weight: 600; }
        code { background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
        pre { background-color: #1e293b; color: white; padding: 15px; border-radius: 8px; overflow-x: auto; }
        @media print {
            body { max-width: 100%; padding: 0; }
        }
    </style>
</head>
<body>
    ${htmlBody}
<script>
    if (document.querySelector('code.language-mermaid')) {
        const script = document.createElement('script');
        script.src = "https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js";
        script.onload = () => { mermaid.initialize({startOnLoad:true}); document.querySelectorAll('code.language-mermaid').forEach(el => { const pre = el.parentElement; pre.outerHTML = '<div class="mermaid">' + el.textContent + '</div>'; }); mermaid.init(); };
        document.head.appendChild(script);
    }
</script>
</body>
</html>`;

        const outFilename = filename.replace('.md', '.html');
        rootFolder.file(outFilename, fullHtmlFile);
    }

    const content = await zip.generateAsync({ type: 'nodebuffer' });
    const zipName = `${formData.companyName.replace(/[^a-z0-9]/gi, '_')}_SOC2_Readiness_Kit.zip`;
    const outputPath = path.join(downloadDir, zipName);
    fs.writeFileSync(outputPath, content);
    console.log(`Generated: ${outputPath}`);
}

async function runTests() {
    console.log(`Starting 5 automated test cases. Saving downloads to: ${downloadDir}`);
    for (const [index, data] of testCases.entries()) {
        console.log(`\nTest Case ${index + 1}: ${data.companyName}`);
        await generateZip(data);
    }
    console.log(`\n✅ All 5 test cases generated successfully!`);
}

runTests().catch(console.error);
