
import type { Express, Request, Response, NextFunction } from "express";
import { storage } from "./storage";

export function registerAdminRoutes(app: Express) {
  // Simple admin dashboard to view contact submissions
  app.get("/admin/contacts", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contacts = await storage.getContactRequests();
      
      // Simple HTML dashboard
      const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Submissions - Mission Metal Buildings</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background-color: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; }
        h1 { color: #2c5aa0; border-bottom: 3px solid #f39c12; padding-bottom: 10px; }
        .contact-card { 
            border: 1px solid #ddd; 
            margin: 15px 0; 
            padding: 15px; 
            border-radius: 8px; 
            background: #f9f9f9;
        }
        .contact-header { 
            display: flex; 
            justify-content: space-between; 
            align-items: center; 
            margin-bottom: 10px;
            border-bottom: 1px solid #eee;
            padding-bottom: 10px;
        }
        .contact-name { font-size: 18px; font-weight: bold; color: #2c5aa0; }
        .contact-date { color: #666; font-size: 14px; }
        .contact-info { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 10px 0; }
        .info-item { margin: 5px 0; }
        .label { font-weight: bold; color: #333; }
        .message-section { margin-top: 15px; padding-top: 15px; border-top: 1px solid #eee; }
        .no-contacts { text-align: center; color: #666; padding: 40px; }
        .stats { 
            background: #2c5aa0; 
            color: white; 
            padding: 15px; 
            border-radius: 8px; 
            margin-bottom: 20px; 
            text-align: center; 
        }
        .export-btn {
            background: #f39c12;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin-bottom: 20px;
        }
        .export-btn:hover { background: #e67e22; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Contact Submissions Dashboard</h1>
        
        <div class="stats">
            <h2>Total Submissions: ${contacts.length}</h2>
            <p>Last updated: ${new Date().toLocaleString()}</p>
        </div>

        <button class="export-btn" onclick="exportToCSV()">Export to CSV</button>
        
        ${contacts.length === 0 ? 
          '<div class="no-contacts">No contact submissions yet.</div>' :
          contacts.reverse().map(contact => `
            <div class="contact-card">
                <div class="contact-header">
                    <div class="contact-name">${contact.fullName}</div>
                    <div class="contact-date">${new Date(contact.createdAt!).toLocaleString()}</div>
                </div>
                
                <div class="contact-info">
                    <div>
                        <div class="info-item"><span class="label">Email:</span> <a href="mailto:${contact.email}">${contact.email}</a></div>
                        <div class="info-item"><span class="label">Phone:</span> <a href="tel:${contact.phone}">${contact.phone}</a></div>
                        <div class="info-item"><span class="label">Location:</span> ${contact.location}</div>
                    </div>
                    <div>
                        <div class="info-item"><span class="label">Building Type:</span> ${contact.buildingType}</div>
                        <div class="info-item"><span class="label">Install Date:</span> ${contact.estimatedInstallDate || 'Not specified'}</div>
                        <div class="info-item"><span class="label">Time Frame:</span> ${contact.etaTimeframe || 'Not specified'}</div>
                    </div>
                </div>
                
                ${contact.message ? `
                <div class="message-section">
                    <div class="label">Message:</div>
                    <div style="margin-top: 5px; padding: 10px; background: white; border-radius: 4px;">
                        ${contact.message.replace(/\n/g, '<br>')}
                    </div>
                </div>
                ` : ''}
            </div>
          `).join('')
        }
    </div>

    <script>
        function exportToCSV() {
            const contacts = ${JSON.stringify(contacts)};
            
            const headers = ['Name', 'Email', 'Phone', 'Location', 'Building Type', 'Install Date', 'Time Frame', 'Message', 'Submitted At'];
            
            const csvContent = [
                headers.join(','),
                ...contacts.map(contact => [
                    '"' + (contact.fullName || '').replace(/"/g, '""') + '"',
                    '"' + (contact.email || '').replace(/"/g, '""') + '"',
                    '"' + (contact.phone || '').replace(/"/g, '""') + '"',
                    '"' + (contact.location || '').replace(/"/g, '""') + '"',
                    '"' + (contact.buildingType || '').replace(/"/g, '""') + '"',
                    '"' + (contact.estimatedInstallDate || '').replace(/"/g, '""') + '"',
                    '"' + (contact.etaTimeframe || '').replace(/"/g, '""') + '"',
                    '"' + (contact.message || '').replace(/"/g, '""') + '"',
                    '"' + new Date(contact.createdAt).toLocaleString() + '"'
                ].join(','))
            ].join('\\n');
            
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'contact-submissions-' + new Date().toISOString().split('T')[0] + '.csv';
            a.click();
            window.URL.revokeObjectURL(url);
        }
    </script>
</body>
</html>`;
      
      res.send(html);
    } catch (error) {
      next(error);
    }
  });
}
