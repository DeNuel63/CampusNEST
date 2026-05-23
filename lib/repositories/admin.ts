import { hostels, landlords, transactions } from "@/lib/mock-data";

export async function listLandlords() {
  return landlords;
}

export async function listTransactions() {
  return transactions;
}

export async function getAdminStats() {
  return {
    platformRevenue: transactions.reduce((sum, transaction) => sum + transaction.platformFee, 0),
    listings: hostels.length,
    landlords: landlords.length,
    transactions: transactions.length,
    pendingLandlords: landlords.filter((landlord) => !landlord.approved).length
  };
}
