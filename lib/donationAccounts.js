/**
 * JazzCash / EasyPaisa / Bank account details shown for manual donations.
 * Update these or move to DB/env for admin-editable values.
 */
export const DONATION_ACCOUNTS = {
  jazzcash: {
    title: "JazzCash",
    accountTitle: "Account Title",
    number: "0300 1234567",
    note: "Send your donation to the number above. Add donation reference in remarks if possible.",
  },
  easypaisa: {
    title: "EasyPaisa",
    accountTitle: "Account Title",
    number: "0300 1234567",
    note: "Send your donation to the number above. Add donation reference in remarks if possible.",
  },
  bank_transfer: {
    title: "Bank Transfer",
    bankName: "Bank Name",
    accountTitle: "Khidmat-e-Insaniyat",
    accountNumber: "1234-5678901234",
    iban: "PK00 XXXX XXXX XXXX XXXX XXXX",
    note: "Transfer the amount to the account above. Use your email or name as reference.",
  },
};
