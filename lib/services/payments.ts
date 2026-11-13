import { PaymentTransaction, PaymentStatus, TransactionType } from "@/types/database";

const PAYMENTS_STORAGE_KEY = "reloop_payment_transactions";

const INITIAL_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: "tx-1",
    transaction_number: "TXN-2026-0081",
    type: "customer_payout",
    related_record_id: "pk-1",
    related_reference: "RL-PK-88102",
    beneficiary_or_payer: "Priya Sharma",
    amount: 4500,
    payment_method: "UPI (priya.sharma@okhdfcbank)",
    utr_number: "UTR-2026-HDFC-881920",
    status: "completed",
    payment_mode: "demo",
    notes: "Offer accepted for Lenovo ThinkPad T480 post-bench diagnostic inspection.",
    is_demo: true,
    created_at: "2026-11-06T15:00:00Z",
    settled_at: "2026-11-06T15:15:00Z",
  },
  {
    id: "tx-2",
    transaction_number: "TXN-2026-0082",
    type: "customer_payout",
    related_record_id: "pk-2",
    related_reference: "RL-PK-88105",
    beneficiary_or_payer: "Arun Verma",
    amount: 1800,
    payment_method: "UPI (arun.v@okaxis)",
    status: "pending",
    payment_mode: "demo",
    notes: "Offer accepted for Samsung Galaxy S9 (routed to Bulk Parts Recovery LOT-2026-08).",
    is_demo: true,
    created_at: "2026-11-07T16:20:00Z",
  },
  {
    id: "tx-3",
    transaction_number: "TXN-2026-0083",
    type: "store_order",
    related_record_id: "ord-1",
    related_reference: "RL-ORD-2026-8812",
    beneficiary_or_payer: "Ananya Sharma",
    amount: 28999,
    payment_method: "UPI (Demo Gateway)",
    utr_number: "SIM-UPI-2026-77881",
    status: "completed",
    payment_mode: "demo",
    notes: "Consumer store order for Certified Refurbished Lenovo ThinkPad X1 Carbon Gen 9.",
    is_demo: true,
    created_at: "2026-11-12T11:45:00Z",
    settled_at: "2026-11-12T11:45:30Z",
  },
  {
    id: "tx-4",
    transaction_number: "TXN-2026-0084",
    type: "vendor_wholesale",
    related_record_id: "vord-1",
    related_reference: "RL-VORD-2026-0042",
    beneficiary_or_payer: "Kavita Electronics & Micro-Soldering Lab",
    amount: 5074,
    payment_method: "B2B NetBanking (HDFC Bank)",
    utr_number: "B2B-NET-2026-99014",
    status: "completed",
    payment_mode: "demo",
    notes: "Wholesale lot allocation: LOT-2026-08 (2 Units) including 18% GST.",
    is_demo: true,
    created_at: "2026-11-09T10:20:00Z",
    settled_at: "2026-11-09T10:22:00Z",
  },
];

export function getStoredTransactions(): PaymentTransaction[] {
  if (typeof window === "undefined") return INITIAL_TRANSACTIONS;
  try {
    const raw = localStorage.getItem(PAYMENTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_TRANSACTIONS;
  } catch {
    return INITIAL_TRANSACTIONS;
  }
}

export function saveStoredTransactions(transactions: PaymentTransaction[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(transactions));
    window.dispatchEvent(new Event("reloop_payments_updated"));
  } catch (err) {
    console.error("Failed to save transactions to localStorage", err);
  }
}

export async function getPaymentTransactions(): Promise<PaymentTransaction[]> {
  return getStoredTransactions();
}

export async function reconcilePayment(
  id: string,
  utrNumber?: string,
  notes?: string
): Promise<PaymentTransaction | null> {
  const txs = getStoredTransactions();
  const tx = txs.find((t) => t.id === id);
  if (!tx) return null;

  tx.status = "completed";
  tx.settled_at = new Date().toISOString();
  if (utrNumber) tx.utr_number = utrNumber;
  if (notes) tx.notes = notes;

  saveStoredTransactions(txs);
  return tx;
}

export interface DisbursePayoutInput {
  relatedReference: string;
  beneficiaryName: string;
  amount: number;
  paymentMethod: string;
  notes?: string;
}

export async function disburseCustomerPayout(input: DisbursePayoutInput): Promise<PaymentTransaction> {
  const txs = getStoredTransactions();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const now = new Date().toISOString();

  const newTx: PaymentTransaction = {
    id: `tx-${Date.now()}`,
    transaction_number: `TXN-2026-${rand}`,
    type: "customer_payout",
    related_record_id: `rec-${rand}`,
    related_reference: input.relatedReference,
    beneficiary_or_payer: input.beneficiaryName,
    amount: input.amount,
    payment_method: input.paymentMethod,
    utr_number: `UTR-2026-IMPS-${Math.floor(100000 + Math.random() * 900000)}`,
    status: "completed",
    payment_mode: "demo",
    notes: input.notes || "Customer valuation payout disbursed via instant IMPS/UPI gateway.",
    is_demo: true,
    created_at: now,
    settled_at: now,
  };

  txs.unshift(newTx);
  saveStoredTransactions(txs);
  return newTx;
}

export function getFinancialMetrics() {
  const txs = getStoredTransactions();
  const storeInflows = txs
    .filter((t) => t.type === "store_order" && t.status === "completed")
    .reduce((acc, t) => acc + t.amount, 0);

  const wholesaleInflows = txs
    .filter((t) => t.type === "vendor_wholesale" && t.status === "completed")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalInflows = storeInflows + wholesaleInflows;

  const customerPayoutsCompleted = txs
    .filter((t) => t.type === "customer_payout" && t.status === "completed")
    .reduce((acc, t) => acc + t.amount, 0);

  const pendingPayouts = txs
    .filter((t) => t.type === "customer_payout" && t.status === "pending")
    .reduce((acc, t) => acc + t.amount, 0);

  const netBalance = totalInflows - customerPayoutsCompleted;

  return {
    storeInflows,
    wholesaleInflows,
    totalInflows,
    customerPayoutsCompleted,
    pendingPayouts,
    netBalance,
  };
}

