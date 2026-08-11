export const printOrDownloadCertificate = (studentName, eventTitle, eventDate, verificationCode) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to download your verified certificate.');
    return;
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Certificate of Participation - ${studentName}</title>
      <style>
        body {
          font-family: 'Georgia', serif;
          background: #f8fafc;
          margin: 0;
          padding: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
        }
        .cert-card {
          width: 800px;
          background: #ffffff;
          border: 12px double #1e3a8a;
          padding: 60px;
          text-align: center;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          position: relative;
        }
        .watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-30deg);
          font-size: 80px;
          color: rgba(30, 58, 138, 0.04);
          font-weight: bold;
          text-transform: uppercase;
          pointer-events: none;
          white-space: nowrap;
        }
        .header {
          font-size: 24px;
          letter-spacing: 4px;
          color: #1e3a8a;
          text-transform: uppercase;
          font-weight: bold;
          margin-bottom: 8px;
        }
        .sub-header {
          font-size: 14px;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 40px;
        }
        .title {
          font-size: 36px;
          color: #0f172a;
          font-weight: normal;
          margin-bottom: 20px;
        }
        .presented-to {
          font-size: 16px;
          color: #475569;
          font-style: italic;
          margin-bottom: 12px;
        }
        .student-name {
          font-size: 32px;
          color: #1d4ed8;
          font-weight: bold;
          border-bottom: 2px solid #cbd5e1;
          display: inline-block;
          padding-bottom: 4px;
          margin-bottom: 24px;
        }
        .description {
          font-size: 16px;
          color: #334155;
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto 40px auto;
        }
        .footer {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: 40px;
          border-top: 1px solid #e2e8f0;
          padding-top: 20px;
        }
        .sig-block {
          text-align: center;
        }
        .sig-line {
          width: 160px;
          border-bottom: 1px solid #475569;
          margin-bottom: 6px;
        }
        .sig-title {
          font-size: 12px;
          color: #64748b;
          text-transform: uppercase;
        }
        .qr-seal {
          font-family: monospace;
          font-size: 11px;
          color: #64748b;
          background: #f1f5f9;
          padding: 8px 14px;
          border-radius: 4px;
          border: 1px dashed #cbd5e1;
        }
      </style>
    </head>
    <body>
      <div class="cert-card">
        <div class="watermark">Campus Verified</div>
        <div class="header">Campus Event Discovery Portal</div>
        <div class="sub-header">Official Certificate of Participation</div>
        <div class="presented-to">This is to certify that</div>
        <div class="student-name">${studentName}</div>
        <div class="description">
          has actively participated in and successfully completed 
          <strong>"${eventTitle}"</strong> held on ${eventDate}.
        </div>
        <div class="footer">
          <div class="sig-block">
            <div class="sig-line"></div>
            <div class="sig-title">Dean of Student Affairs</div>
          </div>
          <div class="qr-seal">
            VERIFIED CREDENTIAL<br/>
            ID: ${verificationCode}<br/>
            Issued via Campus Discovery Platform
          </div>
          <div class="sig-block">
            <div class="sig-line"></div>
            <div class="sig-title">Event Organizer Lead</div>
          </div>
        </div>
      </div>
      <script>
        window.onload = function() {
          window.print();
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};

export const printSummaryReport = (reportTitle, dataSummary) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${reportTitle}</title>
      <style>
        body { font-family: system-ui, sans-serif; padding: 30px; color: #1e293b; }
        h1 { color: #1d4ed8; font-size: 24px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
        .meta { color: #64748b; font-size: 13px; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th, td { border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 13px; text-align: left; }
        th { background: #f1f5f9; color: #0f172a; font-weight: 600; }
        tr:nth-child(even) { background: #f8fafc; }
        .summary-box { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 16px; margin-bottom: 20px; font-size: 14px; }
      </style>
    </head>
    <body>
      <h1>Campus Analytics & Executive Report</h1>
      <div class="meta">Generated on ${new Date().toLocaleString()} | Campus Event Discovery Platform</div>
      <div class="summary-box">
        <strong>${reportTitle}</strong><br/>
        Report ID: RPT-${Date.now().toString().slice(-8)} | Scope: Campus Wide Overview
      </div>
      <table>
        <thead>
          <tr>
            ${Object.keys(dataSummary[0] || {}).map(k => `<th>${k.toUpperCase()}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${dataSummary.map(row => `
            <tr>
              ${Object.values(row).map(val => `<td>${val}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
      <script>
        window.onload = function() { window.print(); };
      </script>
    </body>
    </html>
  `;
  printWindow.document.write(html);
  printWindow.document.close();
};
