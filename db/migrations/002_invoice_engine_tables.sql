-- Invoice Engine Tables
-- Migration: 002_invoice_engine_tables.sql

-- ============================================================
-- Invoice Table
-- ============================================================
CREATE TABLE IF NOT EXISTS invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_number VARCHAR(50) NOT NULL,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
    calculation_snapshot_id UUID NOT NULL REFERENCES fee_calculations(id) ON DELETE RESTRICT,
    academic_year_id UUID REFERENCES academic_years(id) ON DELETE SET NULL,
    financial_year_id UUID REFERENCES financial_years(id) ON DELETE SET NULL,
    billing_event VARCHAR(100) NOT NULL DEFAULT 'fee_collection',
    billing_cycle VARCHAR(50),
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date DATE NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'INR',
    subtotal NUMERIC(14,2) NOT NULL DEFAULT 0,
    total_discount NUMERIC(14,2) NOT NULL DEFAULT 0,
    total_concession NUMERIC(14,2) NOT NULL DEFAULT 0,
    total_scholarship NUMERIC(14,2) NOT NULL DEFAULT 0,
    total_tax NUMERIC(14,2) NOT NULL DEFAULT 0,
    total_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    amount_paid NUMERIC(14,2) NOT NULL DEFAULT 0,
    outstanding_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'cancelled', 'credit_note')),
    payment_status VARCHAR(20) NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'partial', 'paid', 'overdue')),
    payment_terms INTEGER NOT NULL DEFAULT 30,
    institution_name VARCHAR(255),
    institution_address TEXT,
    student_name VARCHAR(255),
    student_admission_number VARCHAR(50),
    student_grade VARCHAR(50),
    student_section VARCHAR(50),
    parent_name VARCHAR(255),
    parent_email VARCHAR(255),
    parent_phone VARCHAR(20),
    notes TEXT,
    created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    published_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    cancelled_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    version INTEGER NOT NULL DEFAULT 1
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_invoices_invoice_number ON invoices(invoice_number) WHERE deleted_at IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_invoices_snapshot ON invoices(calculation_snapshot_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_invoices_student_id ON invoices(student_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_invoices_due_date ON invoices(due_date) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_invoices_issue_date ON invoices(issue_date) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_invoices_created_at ON invoices(created_at) WHERE deleted_at IS NULL;

-- ============================================================
-- Invoice Line Items
-- ============================================================
CREATE TABLE IF NOT EXISTS invoice_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
    fee_category_id UUID REFERENCES fee_categories(id) ON DELETE SET NULL,
    fee_structure_id UUID REFERENCES fee_structures(id) ON DELETE SET NULL,
    fee_plan_id UUID REFERENCES fee_plans(id) ON DELETE SET NULL,
    description VARCHAR(500) NOT NULL,
    quantity NUMERIC(10,2) NOT NULL DEFAULT 1,
    unit_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    discount_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    concession_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    scholarship_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    tax_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    line_total NUMERIC(14,2) NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    version INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS idx_invoice_lines_invoice_id ON invoice_lines(invoice_id);
CREATE INDEX IF NOT EXISTS idx_invoice_lines_fee_category ON invoice_lines(fee_category_id);
CREATE INDEX IF NOT EXISTS idx_invoice_lines_fee_structure ON invoice_lines(fee_structure_id);

-- ============================================================
-- Credit Notes
-- ============================================================
CREATE TABLE IF NOT EXISTS credit_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    credit_note_number VARCHAR(50) NOT NULL,
    invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE RESTRICT,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
    academic_year_id UUID REFERENCES academic_years(id) ON DELETE SET NULL,
    financial_year_id UUID REFERENCES financial_years(id) ON DELETE SET NULL,
    credit_note_type VARCHAR(20) NOT NULL CHECK (credit_note_type IN ('invoice_adjustment', 'partial_payment_refund', 'scholarship_adjustment', 'concession_adjustment', 'overpayment_refund')),
    reason TEXT NOT NULL,
    total_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    outstanding_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'cancelled')),
    notes TEXT,
    created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    published_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    cancelled_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    version INTEGER NOT NULL DEFAULT 1
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_credit_notes_number ON credit_notes(credit_note_number) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_credit_notes_invoice_id ON credit_notes(invoice_id);
CREATE INDEX IF NOT EXISTS idx_credit_notes_student_id ON credit_notes(student_id);

-- ============================================================
-- Credit Note Line Items
-- ============================================================
CREATE TABLE IF NOT EXISTS credit_note_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    credit_note_id UUID NOT NULL REFERENCES credit_notes(id) ON DELETE CASCADE,
    invoice_line_id UUID REFERENCES invoice_lines(id) ON DELETE SET NULL,
    description VARCHAR(500) NOT NULL,
    quantity NUMERIC(10,2) NOT NULL DEFAULT 1,
    unit_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    discount_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    concession_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    scholarship_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    tax_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    line_total NUMERIC(14,2) NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    version INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS idx_credit_note_lines_credit_note_id ON credit_note_lines(credit_note_id);
CREATE INDEX IF NOT EXISTS idx_credit_note_lines_invoice_line ON credit_note_lines(invoice_line_id);

-- ============================================================
-- Invoice Audit Log
-- ============================================================
CREATE TABLE IF NOT EXISTS invoice_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
    credit_note_id UUID REFERENCES credit_notes(id) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL,
    event_data JSONB DEFAULT '{}',
    performed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    performed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ip_address VARCHAR(45)
);

CREATE INDEX IF NOT EXISTS idx_invoice_audit_invoice_id ON invoice_audit_log(invoice_id);
CREATE INDEX IF NOT EXISTS idx_invoice_audit_credit_note_id ON invoice_audit_log(credit_note_id);
CREATE INDEX IF NOT EXISTS idx_invoice_audit_event_type ON invoice_audit_log(event_type);
CREATE INDEX IF NOT EXISTS idx_invoice_audit_performed_at ON invoice_audit_log(performed_at);

-- ============================================================
-- Invoice Number Sequence
-- ============================================================
CREATE TABLE IF NOT EXISTS invoice_sequences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    academic_year_id UUID REFERENCES academic_years(id) ON DELETE SET NULL,
    institution_name VARCHAR(255) NOT NULL,
    year_prefix VARCHAR(10) NOT NULL,
    last_number INTEGER NOT NULL DEFAULT 0,
    prefix_format VARCHAR(50) NOT NULL DEFAULT 'INV-{YYYY}-{SEQ}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_invoice_sequences_key ON invoice_sequences(institution_name, year_prefix, academic_year_id);

-- ============================================================
-- RLS Policies - Invoices
-- ============================================================
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS invoice_select ON invoices FOR SELECT USING (deleted_at IS NULL);
CREATE POLICY IF NOT EXISTS invoice_insert ON invoices FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS invoice_update ON invoices FOR UPDATE USING (deleted_at IS NULL) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS invoice_delete ON invoices FOR DELETE USING (deleted_at IS NULL) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Invoice Lines
-- ============================================================
ALTER TABLE invoice_lines ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS invoice_line_select ON invoice_lines FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS invoice_line_insert ON invoice_lines FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS invoice_line_update ON invoice_lines FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS invoice_line_delete ON invoice_lines FOR DELETE USING (true) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Credit Notes
-- ============================================================
ALTER TABLE credit_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS credit_note_select ON credit_notes FOR SELECT USING (deleted_at IS NULL);
CREATE POLICY IF NOT EXISTS credit_note_insert ON credit_notes FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS credit_note_update ON credit_notes FOR UPDATE USING (deleted_at IS NULL) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS credit_note_delete ON credit_notes FOR DELETE USING (deleted_at IS NULL) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Credit Note Lines
-- ============================================================
ALTER TABLE credit_note_lines ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS credit_note_line_select ON credit_note_lines FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS credit_note_line_insert ON credit_note_lines FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS credit_note_line_update ON credit_note_lines FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS credit_note_line_delete ON credit_note_lines FOR DELETE USING (true) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Invoice Audit Log
-- ============================================================
ALTER TABLE invoice_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS invoice_audit_log_select ON invoice_audit_log FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS invoice_audit_log_insert ON invoice_audit_log FOR INSERT WITH CHECK (true);

-- ============================================================
-- RLS Policies - Invoice Sequences
-- ============================================================
ALTER TABLE invoice_sequences ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS invoice_sequence_select ON invoice_sequences FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS invoice_sequence_insert ON invoice_sequences FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS invoice_sequence_update ON invoice_sequences FOR UPDATE USING (true) WITH CHECK (true);

-- ============================================================
-- Updates trigger
-- ============================================================
CREATE OR REPLACE FUNCTION update_invoice_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.version = COALESCE(NEW.version, 1) + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_invoices_update_timestamp ON invoices;
CREATE TRIGGER trg_invoices_update_timestamp
    BEFORE UPDATE ON invoices
    FOR EACH ROW
    EXECUTE FUNCTION update_invoice_timestamps();

CREATE OR REPLACE FUNCTION update_invoice_line_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.version = COALESCE(NEW.version, 1) + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_invoice_lines_update_timestamp ON invoice_lines;
CREATE TRIGGER trg_invoice_lines_update_timestamp
    BEFORE UPDATE ON invoice_lines
    FOR EACH ROW
    EXECUTE FUNCTION update_invoice_line_timestamps();

CREATE OR REPLACE FUNCTION update_credit_note_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.version = COALESCE(NEW.version, 1) + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_credit_notes_update_timestamp ON credit_notes;
CREATE TRIGGER trg_credit_notes_update_timestamp
    BEFORE UPDATE ON credit_notes
    FOR EACH ROW
    EXECUTE FUNCTION update_credit_note_timestamps();

CREATE OR REPLACE FUNCTION update_credit_note_line_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.version = COALESCE(NEW.version, 1) + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_credit_note_lines_update_timestamp ON credit_note_lines;
CREATE TRIGGER trg_credit_note_lines_update_timestamp
    BEFORE UPDATE ON credit_note_lines
    FOR EACH ROW
    EXECUTE FUNCTION update_credit_note_line_timestamps();