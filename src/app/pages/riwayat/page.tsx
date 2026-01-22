'use client';

import { useState } from 'react';
import FilterHistories from './components/FilterHistories';
import TableHistories from './components/TableHistories';
import ViewHistori from './components/ViewHistori';

interface Transaction {
  id: string;
  date: string;
  time: string;
  platNumber: string;
  driver: string;
  mode: 'Otomatis' | 'Manual';
  bruto: number;
  tara: number;
  netto: number;
  discount: number;
  totalPrice: number;
  operator: string;
  pricePerKg?: number;
}

export default function RiwayatPage() {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | undefined>();
  const [isViewOpen, setIsViewOpen] = useState(false);

  const mockTransactions: Transaction[] = [
    {
      id: '1',
      date: '25/10/2023',
      time: '14:32',
      platNumber: 'BM 8291 QA',
      driver: 'Ahmad Yani',
      mode: 'Otomatis',
      bruto: 12500,
      tara: 1250,
      netto: 11250,
      discount: 2.0,
      totalPrice: 49612500,
      operator: 'Budi S.',
      pricePerKg: 4500,
    },
    {
      id: '2',
      date: '25/10/2023',
      time: '13:45',
      platNumber: 'BK 9921 ZZ',
      driver: 'Suherman',
      mode: 'Manual',
      bruto: 24800,
      tara: 2300,
      netto: 22500,
      discount: 3.0,
      totalPrice: 98325000,
      operator: 'Budi S.',
      pricePerKg: 4500,
    },
  ];

  const handleViewDetail = (id: string) => {
    const transaction = mockTransactions.find((t) => t.id === id);
    setSelectedTransaction(transaction);
    setIsViewOpen(true);
  };

  const handleReprint = (id: string) => {
    console.log('Reprint transaction:', id);
    // Add reprint logic here
  };

  const handleReprintFromModal = () => {
    if (selectedTransaction) {
      handleReprint(selectedTransaction.id);
    }
  };

  return (
    <div className="p-8 space-y-6">

      {/* Filter Section */}
      <FilterHistories />

      {/* Table Section */}
      <TableHistories
        transactions={mockTransactions}
        onViewDetail={handleViewDetail}
        onReprint={handleReprint}
      />

      {/* View Modal */}
      <ViewHistori
        open={isViewOpen}
        onOpenChange={setIsViewOpen}
        transaction={selectedTransaction}
        onReprint={handleReprintFromModal}
      />
    </div>
  );
}