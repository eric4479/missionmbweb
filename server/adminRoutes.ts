import type { Express, Request, Response, NextFunction } from "express";

export function registerAdminRoutes(app: Express) {
    // Simple admin info endpoint - no longer using forms/contact collection
    app.get(
        "/admin/info",
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Info - Mission Metal Buildings</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background-color: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; }
        h1 { color: #2c5aa0; border-bottom: 3px solid #f39c12; padding-bottom: 10px; }
        .info-section { margin: 20px 0; padding: 15px; background: #f9f9f9; border-radius: 8px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Mission Metal Buildings - Admin Info</h1>
        
        <div class="info-section">
            <h2>Website Status</h2>
            <p><strong>Status:</strong> Active and Running</p>
            <p><strong>Last Checked:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>Mode:</strong> Contact Information Display</p>
        </div>

        <div class="info-section">
            <h2>Contact Information</h2>
            <p><strong>Phone:</strong> (555) 123-4567</p>
            <p><strong>Email:</strong> info@missionmb.com</p>
            <p><strong>Business Hours:</strong> Monday - Friday: 8AM - 5PM</p>
        </div>

        <div class="info-section">
            <h2>Services</h2>
            <ul>
                <li>Commercial Buildings</li>
                <li>Garages</li>
                <li>Barns or RVs</li>
                <li>Carports</li>
                <li>Custom Designs</li>
            </ul>
        </div>
    </div>
</body>
</html>`;

                res.send(html);
            } catch (error) {
                next(error);
            }
        },
    );
}
