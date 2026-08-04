const SPREADSHEET_ID = "108I5-w-yvFsYLxhJVxjhuIkeAIF2OARdqZgXTO5fzRM";
const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_sheets/v4";

/**
 * Appends a row to a tab of the Mentora Global enquiry/message spreadsheet.
 * Never throws — the sheet is a secondary destination, so a failure here must
 * not break the visitor's submission.
 */
export async function appendSheetRow(
  tab: "Enquiries" | "Messages",
  row: (string | number)[],
): Promise<{ ok: boolean }> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const connectionKey = process.env["GOOGLE_SHEETS_API_KEY"];

  if (!lovableKey || !connectionKey) {
    console.error("[sheets] missing gateway credentials");
    return { ok: false };
  }

  try {
    const res = await fetch(
      `${GATEWAY_URL}/spreadsheets/${SPREADSHEET_ID}/values/${tab}!A1:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${lovableKey}`,
          "X-Connection-Api-Key": connectionKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ values: [row] }),
      },
    );

    if (!res.ok) {
      const body = await res.text();
      console.error(`[sheets] append failed [${res.status}]: ${body}`);
      return { ok: false };
    }

    return { ok: true };
  } catch (err) {
    console.error("[sheets] append threw", err);
    return { ok: false };
  }
}
