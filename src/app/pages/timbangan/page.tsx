"use client";

import { useState } from "react";
import ModeSelector from "./components/ModeSelector";
import VehicleForm from "./components/VehicleForm";
import WeightDisplay from "./components/WeightDisplay";
import CalculationSummary from "./components/CalculationSummary";

export default function TimbangPage() {
  // State Management
  const [mode, setMode] = useState<"otomatis" | "manual">("otomatis");
  const [plateNumber, setPlateNumber] = useState("BM 8291 QA");
  const [driverName, setDriverName] = useState("Ahmad Yani");
  const [commodity, setCommodity] = useState("Tandan Buah Segar (TBS)");
  const [vehicleType, setVehicleType] = useState("");
  const [currentWeight, setCurrentWeight] = useState(1250);
  const [isStable, setIsStable] = useState(true);

  // Calculation Data
  const beratBruto = 1250;
  const beratTara = null; // Will be filled after Weigh Out
  const beratNetto = null; // Calculated from bruto - tara
  const potonganPercentage = 2;
  const potonganKg = 25;
  const beratDibayar = 1225;
  const hargaPerKg = 2400;
  const total = 2940000;

  // Handlers
  const handleSaveWeighIn = () => {
    console.log("Saving Weigh In...");
    // Add save logic here
  };

  const handleReset = () => {
    console.log("Resetting...");
    setCurrentWeight(0);
  };

  const handleBatal = () => {
    console.log("Cancelling...");
  };

  const handleCetakStruk = () => {
    console.log("Printing receipt...");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Top Section - 3 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Mode & Vehicle Form */}
        <div className="space-y-6">
          <ModeSelector mode={mode} onModeChange={setMode} />
          <VehicleForm
            plateNumber={plateNumber}
            driverName={driverName}
            commodity={commodity}
            vehicleType={vehicleType}
            onPlateNumberChange={setPlateNumber}
            onDriverNameChange={setDriverName}
            onCommodityChange={setCommodity}
            onVehicleTypeChange={setVehicleType}
          />
        </div>

        {/* Center & Right Columns - Weight Display */}
        <div className="lg:col-span-2 space-y-6">
          <WeightDisplay
            weight={currentWeight}
            isStable={isStable}
            status="Menimbang bruto"
            onSaveWeighIn={handleSaveWeighIn}
            onReset={handleReset}
          />
          {/* Bottom Section - Calculation Summary */}
          <CalculationSummary
            beratBruto={beratBruto}
            beratTara={beratTara}
            beratNetto={beratNetto}
            potonganPercentage={potonganPercentage}
            potonganKg={potonganKg}
            beratDibayar={beratDibayar}
            hargaPerKg={hargaPerKg}
            total={total}
            statusTransaksi="Menunggu TARA"
            modeTimbang={mode === "otomatis" ? "Otomatis" : "Manual"}
            onBatal={handleBatal}
            onReset={handleReset}
            onCetakStruk={handleCetakStruk}
          />
        </div>
      </div>
    </div>
  );
}
