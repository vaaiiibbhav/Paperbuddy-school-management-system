create extension if not exists "pgcrypto";

create table schools (
  id uuid primary key default gen_random_uuid(),
  name text not null
);

create table classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  name text not null,
  section text not null
);

create table students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  class_id uuid not null references classes(id) on delete cascade,
  name text not null,
  guardian_contact text not null
);

create table fee_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null check (type in ('tuition','transport','late','custom')),
  amount numeric not null,
  applies_to text not null check (applies_to in ('all','class','student')),
  target_ids uuid[] not null default '{}',
  discount_percent numeric,
  penalty_percent numeric,
  due_date date not null
);

create table fee_assignments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(id) on delete cascade,
  fee_category_id uuid not null references fee_categories(id) on delete cascade,
  amount_due numeric not null,
  amount_paid numeric not null default 0,
  due_date date not null
);

create table transactions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(id) on delete cascade,
  fee_assignment_id uuid references fee_assignments(id) on delete set null,
  mode text not null check (mode in ('upi','cash','cheque')),
  amount numeric not null,
  date date not null,
  status text not null check (status in ('success','pending','failed')),
  receipt_id text not null unique
);

create table ai_alerts (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  severity text not null check (severity in ('high','medium')),
  created_at timestamptz not null default now(),
  dismissed_at timestamptz
);

create table whatsapp_logs (
  id uuid primary key default gen_random_uuid(),
  recipient_student_id uuid not null references students(id) on delete cascade,
  message_type text not null check (message_type in ('fee_reminder','attendance_alert')),
  status text not null check (status in ('queued','sent','delivered','read','failed')),
  sent_at timestamptz,
  delivered_at timestamptz,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

alter table schools enable row level security;
alter table classes enable row level security;
alter table students enable row level security;
alter table fee_categories enable row level security;
alter table fee_assignments enable row level security;
alter table transactions enable row level security;
alter table ai_alerts enable row level security;
alter table whatsapp_logs enable row level security;
