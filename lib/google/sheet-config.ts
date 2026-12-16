/** Tab names and header rows for Norland form submissions. */

/** Sheet the apply, contact, and simulator forms write to. Override with GOOGLE_SPREADSHEET_ID. */
export const NORLAND_SPREADSHEET_ID = "1cmaBpJWDYoEz9T0vJMwflYU1YpgCWqe1N3B6FrA92qI";

export const SUBMISSION_SHEETS = {
  CONTACT_SUBMISSIONS: [
    "submittedAt",
    "submissionId",
    "name",
    "email",
    "subject",
    "message",
  ],
  SIMULATOR_SUBMISSIONS: [
    "submittedAt",
    "submissionId",
    "fullName",
    "email",
    "phone",
    "linkedIn",
    "currentRole",
    "organization",
    "experienceLevel",
    "peGoal",
    "resumeFileName",
    "resumeMimeType",
    "resumeSizeBytes",
    "resumeDriveUrl",
    "driveError",
  ],
  APPLY_SUBMISSIONS: [
    "submittedAt",
    "submissionId",
    "name",
    "email",
    "linkedIn",
    "currentRole",
    "firm",
    "yearsInDealRole",
    "location",
    "sectorWhy",
    "transactionReflection",
    "weeklyCommitment",
    "programme",
  ],
} as const;

export type SubmissionSheetName = keyof typeof SUBMISSION_SHEETS;

export const DEFAULT_SPREADSHEET_TITLE = "Norland Academy Submissions";

export function getSpreadsheetId(): string {
  return process.env.GOOGLE_SPREADSHEET_ID?.trim() || NORLAND_SPREADSHEET_ID;
}
