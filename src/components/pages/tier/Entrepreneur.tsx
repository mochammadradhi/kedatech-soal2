import { useState } from "react";

import BusinessFeature from "@/components/BusinessFeature";
import EntrepreneurFeature from "@/components/EntrepreneurFeature";
import BasicFeature from "@/components/BasicFeature";

const Entrepreneur = () => {
  const [barangMasuk, setBarangMasuk] = useState<string>("");
  const [barangKeluar, setBarangKeluar] = useState<string>("");
  const [keuntungan, setKeuntungan] = useState<number>(0);
  const [log, setLog] = useState<
    { type: string; value: string | number; waktu: string }[]
  >([]);
  const [prediksi, setPrediksi] = useState<number | null>(null);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4 text-yellow-700">Entrepreneur</h2>
      <BasicFeature
        barangMasuk={barangMasuk}
        setBarangMasuk={setBarangMasuk}
        barangKeluar={barangKeluar}
        setBarangKeluar={setBarangKeluar}
        keuntungan={keuntungan}
        setKeuntungan={setKeuntungan}
        log={log}
        setLog={setLog}
      />
      <div className="mb-8">
        <h3 className="font-semibold mb-2 text-blue-700">
          Analisa Penjualan (Chart)
        </h3>
        <div className="bg-gray-50 p-4 rounded">
          <BusinessFeature
            log={log}
            filterType="Barang Keluar"
            chartLabel="Barang Keluar"
            barColor="#0ea5e9"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <EntrepreneurFeature
          log={log}
          prediksi={prediksi}
          setPrediksi={setPrediksi}
        />
      </div>
      <div className="mt-6 p-4 bg-blue-50 rounded text-blue-700 text-center font-semibold">
        Support 7x24 Jam
      </div>
    </div>
  );
};

export default Entrepreneur;
