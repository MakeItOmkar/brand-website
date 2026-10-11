import "server-only";

import { google } from "googleapis";
import nodemailer from "nodemailer";

import { budgetOptions, serviceOptions } from "@/content/contact";

export interface ContactInquiry {
  name: string;
  email: string;
  service: string;
  budget: string;
  details: string;
}

function requiredEnvironment(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required.`);
  }
  return value;
}

export async function appendInquiryToSheet(inquiry: ContactInquiry) {
  const auth = new google.auth.JWT({
    email: requiredEnvironment("GOOGLE_SERVICE_ACCOUNT_EMAIL"),
    key: requiredEnvironment("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheetId = requiredEnvironment("GOOGLE_SHEETS_SPREADSHEET_ID");
  const sheetName = process.env.GOOGLE_SHEETS_SHEET_NAME ?? "Inquiries";
  const escapedSheetName = `'${sheetName.replace(/'/g, "''")}'`;

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${escapedSheetName}!A2:F`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          new Date().toISOString(),
          inquiry.name,
          inquiry.email,
          serviceOptions.find((option) => option.value === inquiry.service)
            ?.label ?? inquiry.service,
          budgetOptions.find((option) => option.value === inquiry.budget)?.label ??
            inquiry.budget,
          inquiry.details,
        ],
      ],
    },
  });
}

export async function sendInquiryEmail(inquiry: ContactInquiry) {
  const host = requiredEnvironment("SMTP_HOST");
  const user = requiredEnvironment("SMTP_USER");
  const pass = requiredEnvironment("SMTP_PASSWORD");
  const port = Number.parseInt(requiredEnvironment("SMTP_PORT"), 10);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid TCP port.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  const sender = process.env.SMTP_FROM || user;
  const recipient = requiredEnvironment("SMTP_TO");

  await transporter.sendMail({
    from: sender,
    to: recipient,
    replyTo: inquiry.email,
    subject: "New website inquiry",
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Primary service: ${serviceOptions.find((option) => option.value === inquiry.service)?.label ?? inquiry.service}`,
      `Estimated budget: ${budgetOptions.find((option) => option.value === inquiry.budget)?.label ?? inquiry.budget}`,
      "",
      "Project details:",
      inquiry.details,
    ].join("\n"),
  });
}
