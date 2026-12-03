import ItemTransaksi from './ItemTransaksi';
function DaftarTransaksi({transaksi,onHapus,formatRupiah}){if(!transaksi.length)return <p className="empty">Belum ada transaksi. Tambahkan pemasukan atau pengeluaran pertama.</p>;return <ul className="list">{transaksi.map(t=><ItemTransaksi key={t.id} transaksi={t} onHapus={onHapus} formatRupiah={formatRupiah}/>)}</ul>} export default DaftarTransaksi;
