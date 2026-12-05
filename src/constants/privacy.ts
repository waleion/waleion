/** Identifies the notice displayed to visitors and recorded with new submissions. */
export const PRIVACY_NOTICE_UPDATED = "2026-12-05";
export const PRIVACY_NOTICE_VERSION = `${PRIVACY_NOTICE_UPDATED}.2`;

export const CONSENT_PURPOSES = {
  enquiry_response: {
    id: "enquiry_response",
    form: "contact",
    description:
      "Processing contact details and the enquiry message in order to review and respond to a project inquiry submitted through this website.",
  },
  data_rights_request: {
    id: "data_rights_request",
    form: "data-rights",
    description:
      "Processing the details of a data-principal request in order to receive, verify, and handle that request.",
  },
} as const;

export type ConsentPurposeId = keyof typeof CONSENT_PURPOSES;

export type ConsentRecord = {
  subject_email: string;
  purpose_id: ConsentPurposeId;
  status: "given";
  timestamp: string;
  notice_version: string;
  source_form: string;
  source_page: string;
};

export const DATA_RIGHTS_TYPES = [
  { id: "access", label: "Access / information about personal data" },
  { id: "correction", label: "Correction of personal data" },
  { id: "erasure", label: "Erasure of personal data" },
  { id: "withdraw_consent", label: "Withdrawal of consent" },
  { id: "grievance", label: "Grievance" },
  { id: "other", label: "Other request" },
] as const;

export type DataRightsTypeId = (typeof DATA_RIGHTS_TYPES)[number]["id"];
