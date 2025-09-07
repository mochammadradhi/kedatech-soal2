import React from "react";
import * as XLSX from "xlsx";

type LogItem = {
  type: string;
  value: string | number;
  waktu: string;
};

type EntrepreneurFeatureProps = {
  log: LogItem[];
  prediksi: number | null;
  setPrediksi: (val: number | null) => void;
};

const EntrepreneurFeature: React.FC<EntrepreneurFeatureProps> = ({
  log,
  prediksi,
  setPrediksi,
}) => {
  const handleExportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(log);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "LogAktivitas");
    XLSX.writeFile(wb, "log-aktivitas.xlsx");
  };

  const handlePrediksi = () => {
    const keuntunganArr = log
      .filter((item) => item.type === "Keuntungan")
      .map((item) => Number(item.value));
    if (keuntunganArr.length === 0) {
      setPrediksi(null);
      return;
    }
    const avg = keuntunganArr.reduce((a, b) => a + b, 0) / keuntunganArr.length;
    setPrediksi(Math.round(avg * 1.2));
  };

  return (
    <div>
      <button
        onClick={handleExportExcel}
        className="mb-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
      >
        Export ke Excel
      </button>
      <div className="mt-4 flex flex-col gap-2">
        <button
          onClick={handlePrediksi}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          AI Prediksi Penghasilan
        </button>
        {prediksi !== null && (
          <div className="text-blue-700 font-semibold">
            Prediksi Penghasilan Bulan Depan: Rp {prediksi.toLocaleString()}
          </div>
        )}
      </div>
    </div>
  );
};

export default EntrepreneurFeature;
