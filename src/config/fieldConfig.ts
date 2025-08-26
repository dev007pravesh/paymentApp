// src/config/fieldConfig.ts

import { FieldName } from "../types/index";

export const fieldConfig: Record<
  FieldName,
  {
    label: string;
    placeholder: string;
    keyboardType: "default" | "numeric" | "decimal-pad";
    maxLength?: number;
  }
> = {
  recipientName: {
    label: "Recipient Name",
    placeholder: "Enter recipient's full name",
    keyboardType: "default",
  },
  accountNumber: {
    label: "Account Number",
    placeholder: "Enter account number",
    keyboardType: "numeric",
  },
  amount: {
    label: "Amount",
    placeholder: "Enter amount",
    keyboardType: "decimal-pad",
  },
  iban: {
    label: "IBAN (34 characters)",
    placeholder: "Enter IBAN",
    keyboardType: "default",
    maxLength: 34,
  },
  swiftCode: {
    label: "SWIFT Code",
    placeholder: "Enter SWIFT code (e.g., AAAA-BB-CC-12)",
    keyboardType: "default",
  },
};
