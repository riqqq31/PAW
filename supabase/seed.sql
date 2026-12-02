-- Data awal simulasi (6 contoh; tambah sampai 10-15 dari spreadsheet komunitas)
-- Jalankan SETELAH schema.sql. Semua data DUMMY.

insert into laporan (id, jenis_hewan, lokasi, deskripsi, nama_pelapor, kontak_pelapor, created_at) overriding system value values
 (1,'Kucing','Dekat pasar Cikarang Baru','Kucing oren jinak, sehat, suka bermain.','Rina','081200000001','2026-11-20T08:00:00Z'),
 (2,'Anjing','Belakang terminal Cikarang','Anjing campuran, ramah ke anak-anak.','Dedi','081200000002','2026-11-18T09:30:00Z'),
 (3,'Kucing','Taman kompleks Jababeka','Kucing abu-abu kurus, ada luka kecil di kaki belakang.','Sari','081200000003','2026-11-24T07:15:00Z'),
 (4,'Anjing','Jalan Industri Selatan','Anak anjing sendirian di pinggir jalan, tampak lemas.','Budi','081200000004','2026-11-29T16:45:00Z'),
 (5,'Kucing','Depan minimarket Lippo Cikarang','Induk kucing dengan dua anak, butuh penampungan.','Intan','081200000005','2026-12-01T06:50:00Z'),
 (6,'Kucing','Perumahan Taman Mutiara','Kucing putih mata biru, tenang.','Anton','081200000006','2026-11-15T11:00:00Z');

insert into hewan (id, laporan_id, jenis, nama, usia, deskripsi, status, created_at, updated_at) overriding system value values
 (1,1,'Kucing','Mochi','± 4 bulan','Kucing oren jinak, sehat, dan suka bermain.','Siap Diadopsi','2026-11-20T08:00:00Z','2026-11-27T10:00:00Z'),
 (2,2,'Anjing','Bruno','± 1 tahun','Anjing campuran, ramah ke anak-anak, butuh halaman untuk bermain.','Siap Diadopsi','2026-11-18T09:30:00Z','2026-11-26T14:00:00Z'),
 (3,3,'Kucing',null,'Belum diketahui','Kucing abu-abu kurus, ada luka kecil di kaki belakang.','Dirawat','2026-11-24T07:15:00Z','2026-11-28T09:00:00Z'),
 (4,4,'Anjing',null,'Belum diketahui','Anak anjing ditemukan sendirian, tampak lemas.','Dalam Penanganan','2026-11-29T16:45:00Z','2026-11-30T08:30:00Z'),
 (5,5,'Kucing',null,'Belum diketahui','Induk kucing dengan dua anak, butuh penampungan.','Baru','2026-12-01T06:50:00Z','2026-12-01T06:50:00Z'),
 (6,6,'Kucing','Luna','± 2 tahun','Kucing putih mata biru, tenang, cocok untuk dalam rumah.','Siap Diadopsi','2026-11-15T11:00:00Z','2026-11-25T13:20:00Z');

select setval(pg_get_serial_sequence('laporan','id'), (select max(id) from laporan));
select setval(pg_get_serial_sequence('hewan','id'), (select max(id) from hewan));
