import React from "react";

type LogItem = {
  type: string;
  value: string | number;
  waktu: string;
};

type BasicFeatureProps = {
  barangMasuk: string;
  setBarangMasuk: (val: string) => void;
  barangKeluar: string;
  setBarangKeluar: (val: string) => void;
  keuntungan: number;
  setKeuntungan: (val: number) => void;
  log: LogItem[];
  setLog: (log: LogItem[]) => void;
};

const BasicFeature: React.FC<BasicFeatureProps> = ({
  barangMasuk,
  setBarangMasuk,
  barangKeluar,
  setBarangKeluar,
  keuntungan,
  setKeuntungan,
  log,
  setLog,
}) => {
  const handleMasuk = () => {
    if (barangMasuk) {
      setLog([
        ...log,
        {
          type: "Barang Masuk",
          value: barangMasuk,
          waktu: new Date().toLocaleString(),
        },
      ]);
      setBarangMasuk("");
    }
  };

  const handleKeluar = () => {
    if (barangKeluar) {
      setLog([
        ...log,
        {
          type: "Barang Keluar",
          value: barangKeluar,
          waktu: new Date().toLocaleString(),
        },
      ]);
      setBarangKeluar("");
    }
  };

  const handleKeuntungan = () => {
    if (keuntungan !== 0) {
      setLog([
        ...log,
        {
          type: "Keuntungan",
          value: keuntungan,
          waktu: new Date().toLocaleString(),
        },
      ]);
      setKeuntungan(0);
    }
  };

  return (
    <>
      <div className="mb-6">
        <label className="block font-medium mb-1">Mencatat Barang Masuk</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={barangMasuk}
            onChange={(e) => setBarangMasuk(e.target.value)}
            placeholder="Nama barang masuk"
            className="border rounded px-3 py-2 flex-1"
          />
          <button
            onClick={handleMasuk}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Catat
          </button>
        </div>
      </div>
      <div className="mb-6">
        <label className="block font-medium mb-1">Mencatat Barang Keluar</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={barangKeluar}
            onChange={(e) => setBarangKeluar(e.target.value)}
            placeholder="Nama barang keluar"
            className="border rounded px-3 py-2 flex-1"
          />
          <button
            onClick={handleKeluar}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Catat
          </button>
        </div>
      </div>
      <div className="mb-6">
        <label className="block font-medium mb-1">
          Mencatat Hasil Keuntungan
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            value={keuntungan}
            onChange={(e) => setKeuntungan(Number(e.target.value))}
            placeholder="Jumlah keuntungan"
            className="border rounded px-3 py-2 flex-1"
          />
          <button
            onClick={handleKeuntungan}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Catat
          </button>
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-2">Log Aktivitas</h3>
        {log.length === 0 ? (
          <div className="text-gray-400">Belum ada data.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-2 px-3 border-b text-left">Jenis</th>
                  <th className="py-2 px-3 border-b text-left">Nilai</th>
                  <th className="py-2 px-3 border-b text-left">Waktu</th>
                </tr>
              </thead>
              <tbody>
                {log.map((item, idx) => (
                  <tr key={idx} className="border-b">
                    <td className="py-2 px-3">{item.type}</td>
                    <td className="py-2 px-3">{item.value}</td>
                    <td className="py-2 px-3 text-gray-500">{item.waktu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default BasicFeature;
