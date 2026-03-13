/* ============================================
   SOC2Ready — Client Portal Generator Logic
   Dependencies: JSZip (loaded via CDN in HTML)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('generatorForm');
    const generateBtn = document.getElementById('generateBtn');
    const statusBox = document.getElementById('statusBox');
    const progressBar = document.getElementById('progressBar');
    const progressFill = document.getElementById('progressFill');

    // List of all 24 template files to fetch
    const templateFiles = [
        '01-information-security-policy.md',
        '02-access-control-policy.md',
        '03-incident-response-plan.md',
        '04-vendor-risk-management-policy.md',
        '05-change-management-policy.md',
        '06-data-retention-policy.md',
        '07-disaster-recovery-plan.md',
        '08-risk-assessment-template.md',
        '09-security-awareness-training-policy.md',
        '10-asset-management-policy.md',
        '11-business-continuity-plan.md',
        '12-acceptable-use-policy.md',
        '13-data-classification-policy.md',
        '14-encryption-policy.md',
        '15-password-policy.md',
        '16-physical-security-policy.md',
        '17-network-security-policy.md',
        '18-employee-security-handbook.md',
        '19-security-questionnaire-answers.md',
        '20-risk-register.md',
        '21-evidence-collection-tracker.md',
        '22-system-architecture-template.md',
        '23-vendor-security-questionnaire.md',
        '24-incident-tracking-log.md'
    ];

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // 1. Collect inputs
        const formData = {
            companyName: document.getElementById('companyName').value,
            cisoName: document.getElementById('cisoName').value,
            effectiveDate: document.getElementById('effectiveDate').value,
            cloudProvider: document.getElementById('cloudProvider').value,
            identityProvider: document.getElementById('identityProvider').value,
            mdmSolution: document.getElementById('mdmSolution').value,
            vcsProvider: document.getElementById('vcsProvider').value
        };

        // 2. UI Update: Start generation
        generateBtn.disabled = true;
        generateBtn.innerHTML = `
            <svg class="spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
            Generating Documents...
        `;
        statusBox.innerHTML = `<span style="color: var(--primary-color)">Initializing template engine...</span>`;
        progressBar.style.display = 'block';
        progressFill.style.width = '10%';

        try {
            // 3. Initialize JSZip
            const zip = new JSZip();
            const rootFolder = zip.folder(`${formData.companyName.replace(/[^a-z0-9]/gi, '_')}_SOC2_Policies`);

            // 4. Fetch, replace, and bundle each file
            for (let i = 0; i < templateFiles.length; i++) {
                const filename = templateFiles[i];

                // Update progress
                const progress = Math.floor(10 + ((i / templateFiles.length) * 80));
                progressFill.style.width = `${progress}%`;
                statusBox.innerHTML = `<span>Processing: <strong>${filename}</strong> (${i + 1}/${templateFiles.length})</span>`;

                // Fetch raw markdown from the templates directory
                const response = await fetch(`templates/${filename}`);

                if (!response.ok) {
                    throw new Error(`Failed to load template: ${filename}`);
                }

                let markdownContent = await response.text();

                // 5. Macro Replacement Logic
                markdownContent = markdownContent.replace(/\[COMPANY NAME\]/g, formData.companyName);
                markdownContent = markdownContent.replace(/\[DATE\]/g, formData.effectiveDate);
                // Handle various CISO title placeholders used across templates
                markdownContent = markdownContent.replace(/\[CISO \/ CTO \/ Head of Security\]/g, formData.cisoName);
                markdownContent = markdownContent.replace(/\[CISO \/ Security Officer\]/g, formData.cisoName);
                markdownContent = markdownContent.replace(/\[CISO\]/g, formData.cisoName);
                markdownContent = markdownContent.replace(/\[OWNER\]/g, formData.cisoName);
                markdownContent = markdownContent.replace(/\[CTO \/ VP of Engineering\]/g, formData.cisoName);
                markdownContent = markdownContent.replace(/\[Incident Response Team Lead \/ CISO\]/g, formData.cisoName);
                markdownContent = markdownContent.replace(/\[CISO \/ Vendor Management Team\]/g, formData.cisoName);

                // Tech Stack Replacements
                markdownContent = markdownContent.replace(/\[AWS \/ GCP\]/g, formData.cloudProvider);
                markdownContent = markdownContent.replace(/\[AWS \/ Google Cloud \/ Azure\]/g, formData.cloudProvider);
                markdownContent = markdownContent.replace(/\[AWS \/ GCP \/ Azure\]/g, formData.cloudProvider);

                markdownContent = markdownContent.replace(/\[Okta \/ Google Workspace\]/g, formData.identityProvider);
                markdownContent = markdownContent.replace(/\[Jamf \/ Kandji \/ Intune\]/g, formData.mdmSolution);
                markdownContent = markdownContent.replace(/\[GitHub \/ GitLab\]/g, formData.vcsProvider);
                markdownContent = markdownContent.replace(/\[GitHub \/ GitLab\/ Bitbucket\]/g, formData.vcsProvider);

                // 6. Convert Markdown to HTML so the client can double click and read it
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
    // Mermaid diagram support for the architecture template
    if (document.querySelector('code.language-mermaid')) {
        const script = document.createElement('script');
        script.src = "https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js";
        script.onload = () => { mermaid.initialize({startOnLoad:true}); document.querySelectorAll('code.language-mermaid').forEach(el => { const pre = el.parentElement; pre.outerHTML = '<div class="mermaid">' + el.textContent + '</div>'; }); mermaid.init(); };
        document.head.appendChild(script);
    }
</script>
</body>
</html>`;

                // Add modified HTML file to zip, transforming .md extension to .html
                const outFilename = filename.replace('.md', '.html');
                rootFolder.file(outFilename, fullHtmlFile);
            }

            // 7. Generate ZIP file
            statusBox.innerHTML = `<span style="color: var(--primary-color)">Compressing final package...</span>`;
            progressFill.style.width = '95%';

            const content = await zip.generateAsync({ type: 'blob' });

            // 8. Trigger Download
            const downloadUrl = URL.createObjectURL(content);
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = `${formData.companyName.replace(/[^a-z0-9]/gi, '_')}_SOC2_Readiness_Kit.zip`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(downloadUrl);

            // 8. Success UI State
            progressFill.style.width = '100%';
            progressFill.style.background = '#10b981'; // Green
            statusBox.innerHTML = `<span style="color: #10b981; font-weight: 600;">✅ Success! Your customized SOC 2 policies have been downloaded.</span>`;

            generateBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
                Package Generated
            `;
            generateBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            triggerConfetti();

            // Reset after 5 seconds
            setTimeout(() => {
                generateBtn.disabled = false;
                generateBtn.innerHTML = `
                    Generate & Download ZIP
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                `;
                generateBtn.style.background = '';
                statusBox.innerHTML = `<span>Fill out the fields above to generate your package.</span>`;
                progressBar.style.display = 'none';
                progressFill.style.width = '0%';
                progressFill.style.background = 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))';
            }, 5000);

        } catch (error) {
            console.error('Generation Error:', error);

            progressFill.style.background = '#ef4444'; // Red
            statusBox.innerHTML = `<span style="color: #ef4444; font-weight: 600;">❌ Error: ${error.message}</span>`;

            generateBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                Generation Failed
            `;
            generateBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            generateBtn.disabled = false;
        }
    });

    // Simple Confetti Effect on Success
    function triggerConfetti() {
        const colors = ['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -10 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            document.body.appendChild(confetti);

            const animation = confetti.animate([
                { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
                { transform: `translate3d(${Math.random() * 200 - 100}px, 100vh, 0) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1000,
                easing: 'cubic-bezier(.37,0,.63,1)'
            });

            animation.onfinish = () => confetti.remove();
        }
    }
});
