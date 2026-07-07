import { create } from 'zustand';
import { WALLET, TRANSACTIONS } from '../utils/dummyData';

interface WalletStore {
  balance:      number;
  transactions: typeof TRANSACTIONS;
  addMoney:     (amount: number) => void;
  deductPayment:(amount: number, label: string) => void;
}

export const useWalletStore = create<WalletStore>((set) => ({
  balance:      WALLET.balance,
  transactions: TRANSACTIONS,

  addMoney: (amount) => set((s) => ({
    balance: s.balance + amount,
    transactions: [{ id: `tx_${Date.now()}`, icon: '➕', type: 'credit' as const, label: 'Wallet Top-up', date: 'Just now', amount }, ...s.transactions],
  })),

  deductPayment: (amount, label) => set((s) => ({
    balance: s.balance - amount,
    transactions: [{ id: `tx_${Date.now()}`, icon: '🔧', type: 'debit' as const, label, date: 'Just now', amount }, ...s.transactions],
  })),
}));
