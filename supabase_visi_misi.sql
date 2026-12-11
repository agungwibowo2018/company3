-- Skema tabel visi_misi
create table if not exists public.visi_misi (
  id uuid primary key default gen_random_uuid(),
  lang text not null check (lang in ('ID','EN')),
  type text not null check (type in ('vision','mission')),
  content text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.visi_misi enable row level security;

create policy "anon read visi_misi"
  on public.visi_misi
  for select
  to anon
  using (true);

-- Contoh isi
insert into public.visi_misi (lang, type, content, sort_order) values
('ID','vision','“Menjadi perusahaan energi terkemuka di kawasan timur Indonesia yang berdaya saing global, beretika lingkungan, dan memberikan kesejahteraan bagi masyarakat.”',0),
('ID','mission','Menyelenggarakan operasional pertambangan batubara dengan standar efisiensi, produktivitas, dan keselamatan kerja (K3) tertinggi.',1),
('ID','mission','Mengimplementasikan praktik pengelolaan lingkungan yang berkelanjutan serta aktif dalam program konservasi alam Papua.',2),
('ID','mission','Membangun hubungan harmonis dan memberdayakan komunitas lokal melalui kemitraan strategis dan program CSR yang tepat sasaran.',3),
('EN','vision','“To become the leading energy company in eastern Indonesia — globally competitive, environmentally ethical, and delivering prosperity for the communities we serve.”',0),
('EN','mission','To run coal mining operations at the highest standards of efficiency, productivity, and occupational safety (OHS).',1),
('EN','mission','To implement sustainable environmental management practices and take an active part in Papua''s nature conservation programmes.',2),
('EN','mission','To build harmonious relationships and empower local communities through strategic partnerships and well-targeted CSR programmes.',3);
