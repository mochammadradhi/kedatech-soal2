import BasicFeature from "@/components/BasicFeature";
import React, { useState } from "react";

const Basic = () => {
  const [barangMasuk, setBarangMasuk] = useState<string>("");
  const [barangKeluar, setBarangKeluar] = useState<string>("");
  const [keuntungan, setKeuntungan] = useState<number>(0);
  const [log, setLog] = useState<
    { type: string; value: string | number; waktu: string }[]
  >([]);

  return (
    <div className="max-w-xl  mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4"> Basic</h2>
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
    </div>
  );
};

export default Basic;
