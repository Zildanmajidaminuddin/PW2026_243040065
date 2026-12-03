import {useState} from 'react';
import Kartu from './Kartu';
function Penghitung(){const [jumlah,setJumlah]=useState(0);return <Kartu judul="Penghitung Klik"><div className="row"><div><small>Tombol sudah diklik</small><h3>{jumlah} kali</h3>{jumlah>=5&&<p className="hijau">Wah, kamu rajin sekali mengklik!</p>}</div><div><button onClick={()=>setJumlah(j=>j+1)}>Klik Saya</button> <button className="secondary" onClick={()=>setJumlah(0)}>Ulangi</button></div></div></Kartu>} export default Penghitung;
