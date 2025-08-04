import { Client } from "@notionhq/client";

interface LeadData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  buildingType: string;
  estimatedInstallDate?: string;
  etaTimeframe?: string;
  message?: string;
}

export async function sendLeadToHubSpot(data: LeadData): Promise<boolean> {
  const notion = new Client({ auth: process.env.NOTION_API_KEY });
  const databaseId = process.env.NOTION_DATABASE_ID || "";

  try {
    await notion.pages.create({
      parent: { database_id: databaseId },
      properties: {
        Name: {
          title: [
            {
              text: {
                content: data.fullName,
              },
            },
          ],
        },
        Email: {
          email: data.email,
        },
        Phone: {
          phone_number: data.phone,
        },
        Location: {
          rich_text: [
            {
              text: {
                content: data.location,
              },
            },
          ],
        },
        "Building Type": {
          rich_text: [
            {
              text: {
                content: data.buildingType,
              },
            },
          ],
        },
        "Estimated Install Date": {
          rich_text: [
            {
              text: {
                content: data.estimatedInstallDate || "N/A",
              },
            },
          ],
        },
        "ETA Timeframe": {
          rich_text: [
            {
              text: {
                content: data.etaTimeframe || "N/A",
              },
            },
          ],
        },
        Message: {
          rich_text: [
            {
              text: {
                content: data.message || "N/A",
              },
            },
          ],
        },
      },
    });
    console.log("Lead sent to HubSpot successfully");
    return true;
  } catch (error) {
    console.error("Error sending lead to HubSpot:", error);
    return false;
  }
}