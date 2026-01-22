'use client';

import { Scale, TrendingUp, Truck, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import CardDetail from './components/CardDetail';
import TotalTransaction from './components/TotalTransaction';
import QuickAction from './components/QuickAction';
import Notification from './components/Notification';

export default function DashboardPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Stats Grid - Card Details */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <CardDetail
            title="Total Timbangan Hari Ini"
            value={42}
            unit="Transaksi"
            icon={Scale}
            iconBgColor="bg-blue-100"
            iconColor="text-blue-600"
          />
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <CardDetail
            title="Total Berat Netto"
            value="21,350"
            unit="KG"
            icon={TrendingUp}
            iconBgColor="bg-emerald-100"
            iconColor="text-emerald-600"
          />
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <CardDetail
            title="Rata-rata per Truk"
            value="508"
            unit="KG"
            icon={Truck}
            iconBgColor="bg-purple-100"
            iconColor="text-purple-600"
          />
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <CardDetail
            title="Total Nilai"
            value="96,075"
            unit="Ribu"
            icon={DollarSign}
            iconBgColor="bg-orange-100"
            iconColor="text-orange-600"
          />
        </motion.div>
      </motion.div>

      {/* Transaction & Quick Actions */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <TotalTransaction otomatisCount={38} manualCount={4} />
        <QuickAction />
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Notification />
      </motion.div>
    </div>
  );
}