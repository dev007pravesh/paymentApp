import { FieldName, TransferType } from "../types/index";

export const transferConfig: Record<
  TransferType,
  { title: string; fields: FieldName[] }
> = {
  domestic: {
    title: "Domestic Transfer",
    fields: ["recipientName", "accountNumber", "amount"],
  },
  international: {
    title: "International Transfer",
    fields: [
      "recipientName",
      "accountNumber",
      "amount",
      "iban",
      "swiftCode",
    ],
  },
};
