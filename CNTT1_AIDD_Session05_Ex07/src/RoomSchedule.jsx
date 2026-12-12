import {useEffect, useState} from 'react';
const weekdays=['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
function formatDate(value){const [y,m,d]=value.split('-').map(Number);return `${weekdays[new Date(y,m-1,d).getDay()]}, ${String(d).padStart(2,'0')}/${String(m).padStart(2,'0')}`;}
export default function RoomSchedule() {
 const [rooms,setRooms]=useState([]), [bookings,setBookings]=useState([]), [room,setRoom]=useState(''), [loading,setLoading]=useState(true), [error,setError]=useState('');
 useEffect(()=>{let active=true;
 Promise.all(['/api/rooms','/api/bookings'].map(async url=>{const r=await fetch(url);if(!r.ok)throw new Error('Không tải được lịch theo phòng.');return r.json();}))
 .then(([r,b])=>{if(active){setRooms(r);setBookings(b);setRoom(String(r[0]?.id ?? ''));}})
 .catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});
 return ()=>{active=false;};},[]);
 if(loading)return <p role="status">Đang tải lịch...</p>;
 if(error)return <p role="alert">{error}</p>;
 const rows=bookings.filter(b=>String(b.roomId)===room && !b.cancelled_at).sort((a,b)=>a.date.localeCompare(b.date)||a.startTime.localeCompare(b.startTime));
 return <section aria-label="Lịch theo phòng"><label>Phòng <select value={room} onChange={e=>setRoom(e.target.value)}>{rooms.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
 {rows.length===0?<p>Phòng hiện chưa có lịch đặt.</p>:<div className="booking-list">{rows.map(b=><article className="booking-card" key={b.id}><h2>{b.title}</h2><p>{b.roomName}</p><p>{formatDate(b.date)} · {b.startTime}–{b.endTime}</p><p>{b.owner}</p></article>)}</div>}</section>;
}
