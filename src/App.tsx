import React, { useEffect, useState } from "react";
import "./App.css";

type Anggota = {
  nama: string;
  nik: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
};

type KK = {
  id: number;
  nomorKK: string;
  kepalaKeluarga: string;
  alamat?: string;
  anggota: Anggota[];
};

const EMPTY_ANGGOTA = (): Anggota => ({
  nama: "",
  nik: "",
  jenisKelamin: "",
  tempatLahir: "",
  tanggalLahir: "",
  agama: "",
});

const EMPTY_KK = (): KK => ({
  id: Date.now(),
  nomorKK: "",
  kepalaKeluarga: "",
  alamat: "",
  anggota: [],
});

export default function App() {
  const [kks, setKks] = useState<KK[]>(() => {
    try {
      const raw = localStorage.getItem("kkData");
      return raw ? (JSON.parse(raw) as KK[]) : [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [form, setForm] = useState<KK>(EMPTY_KK());
  const [memberForm, setMemberForm] = useState<Anggota>(EMPTY_ANGGOTA());

  useEffect(() => {
    localStorage.setItem("kkData", JSON.stringify(kks));
  }, [kks]);

  function startAddKK() {
    setForm(EMPTY_KK());
    setEditingIndex(null);
    setShowForm(true);
  }

  function startEditKK(index: number) {
    setForm({ ...kks[index] });
    setEditingIndex(index);
    setShowForm(true);
  }

  function saveKK() {
    if (!form.nomorKK || !form.kepalaKeluarga) {
      alert("Nomor KK dan Kepala Keluarga wajib diisi.");
      return;
    }
    setKks(prev => {
      const copy = [...prev];
      if (editingIndex === null) {
        copy.push({ ...form, id: Date.now() });
      } else {
        copy[editingIndex] = { ...form };
      }
      return copy;
    });
    setShowForm(false);
    setForm(EMPTY_KK());
  }

  function deleteKK(index: number) {
    if (!window.confirm("Yakin ingin menghapus KK ini?")) return;
    setKks(prev => prev.filter((_, i) => i !== index));
  }

  function addMemberToForm() {
    if (!memberForm.nama || !memberForm.nik) {
      alert("Nama dan NIK wajib diisi untuk anggota.");
      return;
    }
    setForm(prev => ({
      ...prev,
      anggota: [...(prev.anggota || []), { ...memberForm }],
    }));
    setMemberForm(EMPTY_ANGGOTA());
  }

  function deleteMemberFromForm(i: number) {
    setForm(prev => {
      const copy = { ...prev, anggota: [...(prev.anggota || [])] };
      copy.anggota.splice(i, 1);
      return copy;
    });
  }

  function cancelForm() {
    setForm(EMPTY_KK());
    setShowForm(false);
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>Aplikasi Data Kartu Keluarga</h1>

      <div style={{ margin: "12px 0", textAlign: "center" }}>
        <button type="button" onClick={startAddKK}>
          Tambah KK
        </button>
      </div>

      {!showForm && (
        <>
          <h3>Daftar KK ({kks.length})</h3>
          {kks.length === 0 && <p>Belum ada data KK.</p>}
          {kks.map((kk, i) => (
            <div
              key={kk.id}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                marginBottom: 8,
                borderRadius: 6,
              }}
            >
              <div><strong>Nomor KK:</strong> {kk.nomorKK}</div>
              <div><strong>Kepala Keluarga:</strong> {kk.kepalaKeluarga}</div>
              <div><strong>Alamat:</strong> {kk.alamat}</div>
              <div><strong>Jumlah Anggota:</strong> {kk.anggota.length}</div>
              <div style={{ marginTop: 6 }}>
                <button type="button" onClick={() => startEditKK(i)}>Edit</button>{" "}
                <button type="button" onClick={() => deleteKK(i)}>Hapus</button>
              </div>
            </div>
          ))}
        </>
      )}

      {showForm && (
        <div style={{ border: "1px solid #ccc", padding: 12, maxWidth: 900 }}>
          <h3>Form Kartu Keluarga</h3>

          <div style={{ marginBottom: 8 }}>
            <label>Nomor KK:</label>
            <input
              value={form.nomorKK}
              onChange={(e) => setForm({ ...form, nomorKK: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: 8 }}>
            <label>Kepala Keluarga:</label>
            <input
              value={form.kepalaKeluarga}
              onChange={(e) => setForm({ ...form, kepalaKeluarga: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: 8 }}>
            <label>Alamat:</label>
            <input
              value={form.alamat}
              onChange={(e) => setForm({ ...form, alamat: e.target.value })}
            />
          </div>

          <hr />
          <h4>Tambah Anggota Keluarga</h4>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <input
              placeholder="Nama"
              value={memberForm.nama}
              onChange={(e) => setMemberForm({ ...memberForm, nama: e.target.value })}
            />
            <input
              placeholder="NIK"
              value={memberForm.nik}
              onChange={(e) => setMemberForm({ ...memberForm, nik: e.target.value })}
            />
            <select
              value={memberForm.jenisKelamin}
              onChange={(e) => setMemberForm({ ...memberForm, jenisKelamin: e.target.value })}
            >
              <option value="">Jenis Kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
            <input
              placeholder="Tempat Lahir"
              value={memberForm.tempatLahir}
              onChange={(e) => setMemberForm({ ...memberForm, tempatLahir: e.target.value })}
            />
            <input
              type="date"
              value={memberForm.tanggalLahir}
              onChange={(e) => setMemberForm({ ...memberForm, tanggalLahir: e.target.value })}
            />
            <select
              value={memberForm.agama}
              onChange={(e) => setMemberForm({ ...memberForm, agama: e.target.value })}
            >
              <option value="">Agama</option>
              <option value="Islam">Islam</option>
              <option value="Kristen">Kristen</option>
              <option value="Katolik">Katolik</option>
              <option value="Hindu">Hindu</option>
              <option value="Buddha">Buddha</option>
              <option value="Konghucu">Konghucu</option>
            </select>

            <button type="button" onClick={addMemberToForm}>
              Tambah Anggota
            </button>
          </div>

          <table style={{ width: "100%", marginTop: 8, borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>NIK</th>
                <th>Jenis Kelamin</th>
                <th>Tempat Lahir</th>
                <th>Tanggal Lahir</th>
                <th>Agama</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {form.anggota.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: "center", padding: 8 }}>
                    Belum ada anggota
                  </td>
                </tr>
              )}
              {form.anggota.map((a, idx) => (
                <tr key={idx}>
                  <td>{idx + 1}</td>
                  <td>{a.nama}</td>
                  <td>{a.nik}</td>
                  <td>{a.jenisKelamin}</td>
                  <td>{a.tempatLahir}</td>
                  <td>{a.tanggalLahir}</td>
                  <td>{a.agama}</td>
                  <td>
                    <button onClick={() => deleteMemberFromForm(idx)}>Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 10 }}>
            <button type="button" onClick={saveKK}>Simpan KK</button>
            <button type="button" onClick={cancelForm} style={{ marginLeft: 8 }}>Batal</button>
          </div>
        </div>
      )}
    </div>
  );
}
