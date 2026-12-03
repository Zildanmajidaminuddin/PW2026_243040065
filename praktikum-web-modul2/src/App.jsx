import {useEffect,useState} from 'react';
import './App.css';
import Kartu from './components/Kartu';
import Penghitung from './components/Penghitung';
import FormTugas from './components/FormTugas';
import ItemTugas from './components/ItemTugas';
import FormTransaksi from './components/FormTransaksi';
import DaftarTransaksi from './components/DaftarTransaksi';
const tugasAwal=[{id:1,judul:'Install Node.js dan Vite',selesai:true},{id:2,judul:'Pelajari useState',selesai:false}];
function baca(kunci,awal){try{const data=localStorage.getItem(kunci);return data?JSON.parse(data):awal}catch(e){console.error(e);return awal}}
function App(){const [tugas,setTugas]=useState(()=>baca('daftar-tugas',tugasAwal));const [filter,setFilter]=useState('semua');const [transaksi,setTransaksi]=useState(()=>baca('daftar-transaksi',[]));const [halaman,setHalaman]=useState('tugas');
useEffect(()=>{console.log('Aplikasi Modul 2 siap digunakan!')},[]);
useEffect(()=>{localStorage.setItem('daftar-tugas',JSON.stringify(tugas))},[tugas]);
useEffect(()=>{localStorage.setItem('daftar-transaksi',JSON.stringify(transaksi))},[transaksi]);
useEffect(()=>{document.title=`(${tugas.filter(t=>!t.selesai).length}) Tugas Belum Selesai`},[tugas]);
const tambahTugas=judul=>setTugas(old=>[...old,{id:Date.now(),judul,selesai:false}]);
const ubahStatus=id=>setTugas(old=>old.map(t=>t.id===id?{...t,selesai:!t.selesai}:t));
const hapusTugas=id=>setTugas(old=>old.filter(t=>t.id!==id));
const hapusSelesai=()=>setTugas(old=>old.filter(t=>!t.selesai));
const tambahTransaksi=t=>setTransaksi(old=>[...old,{...t,id:Date.now()}]);
const hapusTransaksi=id=>setTransaksi(old=>old.filter(t=>t.id!==id));
const selesai=tugas.filter(t=>t.selesai).length;const belum=tugas.length-selesai;
const tampil=tugas.filter(t=>filter==='belum'?!t.selesai:filter==='selesai'?t.selesai:true);
const masuk=transaksi.filter(t=>t.jenis==='pemasukan').reduce((s,t)=>s+Number(t.nominal),0);
const keluar=transaksi.filter(t=>t.jenis==='pengeluaran').reduce((s,t)=>s+Number(t.nominal),0);
const rupiah=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
return <main className="wrap"><header><small>PRAKTIKUM WEB · MODUL 2</small><h1>React Lanjutan</h1><p>Interaktivitas komponen, pengelolaan state, dan penyimpanan data.</p></header><nav><button className={halaman==='tugas'?'active':'secondary'} onClick={()=>setHalaman('tugas')}>✓ Daftar Tugas</button><button className={halaman==='uang'?'active':'secondary'} onClick={()=>setHalaman('uang')}>Rp Catatan Keuangan</button></nav>
{halaman==='tugas'?<><div className="section-title"><div><small>TUGAS 1 & 2</small><h2>Daftar Tugas Praktikum</h2><p>Atur kegiatan dan pantau progres penyelesaiannya.</p></div><div className="counter"><strong>{selesai}/{tugas.length}</strong><small>Tugas selesai</small></div></div><Penghitung/><Kartu judul="Tambah Tugas Baru"><FormTugas onTambah={tambahTugas}/></Kartu><Kartu judul="Daftar Tugas"><div className="stats"><div><b>{belum}</b><small>Belum selesai</small></div><div><b>{selesai}</b><small>Selesai</small></div><div><b>{tugas.length}</b><small>Total tugas</small></div></div><div className="filters">{[['semua','Semua'],['belum','Belum Selesai'],['selesai','Selesai']].map(([v,l])=><button key={v} className={filter===v?'filter-active':'secondary'} onClick={()=>setFilter(v)}>{l}</button>)}</div>{selesai>0&&<button className="danger all-delete" onClick={hapusSelesai}>Hapus Semua yang Selesai</button>}{!tugas.length?<p className="empty">Belum ada tugas. Yuk tambahkan tugas pertamamu!</p>:!tampil.length?<p className="empty">Tidak ada tugas pada kategori filter ini.</p>:<ul className="list">{tampil.map(t=><ItemTugas key={t.id} tugas={t} onUbahStatus={ubahStatus} onHapus={hapusTugas}/>)}</ul>}</Kartu></>:<><div className="section-title"><div><small>TUGAS 3</small><h2>Catatan Keuangan Mini</h2><p>Catat pemasukan dan pengeluaran untuk mengetahui saldo.</p></div></div><div className="balance"><small>Saldo saat ini</small><h2>{rupiah(masuk-keluar)}</h2><small>Berdasarkan seluruh transaksi yang tercatat</small></div><div className="money-stats"><div><small>Total Pemasukan</small><b className="hijau">{rupiah(masuk)}</b></div><div><small>Total Pengeluaran</small><b className="merah">{rupiah(keluar)}</b></div></div><Kartu judul="Tambah Transaksi"><FormTransaksi onTambah={tambahTransaksi}/></Kartu><Kartu judul="Riwayat Transaksi"><DaftarTransaksi transaksi={transaksi} onHapus={hapusTransaksi} formatRupiah={rupiah}/></Kartu></>}
<footer><b>Praktikum Web · Modul 2</b><span>React JS — Event Handling, State, Conditional Rendering, dan useEffect</span></footer></main>}
export default App;
