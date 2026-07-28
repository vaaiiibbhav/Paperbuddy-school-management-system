-- Payment Engine Tables
-- Migration: 003_payment_engine_tables.sql

-- ============================================================
-- Payment Methods (Configuration)
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_methods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(20) NOT NULL CHECK (category IN ('online', 'offline', 'institutional')),
    description TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    requires_authorization BOOLEAN NOT NULL DEFAULT false,
    supports_partial BOOLEAN NOT NULL DEFAULT true,
    supports_refund BOOLEAN NOT NULL DEFAULT true,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT uk_payment_methods_code UNIQUE (code) WHERE deleted_at IS NULL
);

CREATE INDEX IF NOT EXISTS idx_payment_methods_category ON payment_methods(category) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_payment_methods_active ON payment_methods(is_active) WHERE deleted_at IS NULL;

-- ============================================================
-- Payment Instruments
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_instruments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_method_id UUID NOT NULL REFERENCES payment_methods(id) ON DELETE CASCADE,
    institution_name VARCHAR(255) NOT NULL,
    instrument_name VARCHAR(255) NOT NULL,
    instrument_details JSONB DEFAULT '{}',
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    version INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS idx_payment_instruments_method ON payment_instruments(payment_method_id);
CREATE INDEX IF NOT EXISTS idx_payment_instruments_active ON payment_instruments(is_active) WHERE deleted_at IS NULL;

-- ============================================================
-- Payments
-- ============================================================
CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_reference VARCHAR(50) NOT NULL,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
    invoice_id UUID REFERENCES invoices(id) ON DELETE SET NULL,
    amount NUMERIC(14,2) NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'INR',
    payment_method_id UUID NOT NULL REFERENCES payment_methods(id) ON DELETE RESTRICT,
    payment_instrument_id UUID REFERENCES payment_instruments(id) ON DELETE SET NULL,
    channel VARCHAR(50) NOT NULL CHECK (channel IN ('parent_portal', 'student_portal', 'mobile_app', 'finance_office', 'kiosk', 'erp', 'public_link', 'api', 'third_party_integration')),
    payment_provider VARCHAR(100),
    gateway_transaction_id VARCHAR(255),
    authorization_id VARCHAR(255),
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    payment_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'initiated', 'pending', 'authorized', 'captured', 'allocated', 'completed', 'failed', 'cancelled', 'expired', 'partially_refunded', 'refunded', 'disputed')),
    idempotency_key VARCHAR(255),
    parent_name VARCHAR(255),
    parent_email VARCHAR(255),
    parent_phone VARCHAR(20),
    student_name VARCHAR(255),
    student_admission_number VARCHAR(50),
    remarks TEXT,
    created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    published_at TIMESTAMPTZ,
    captured_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    cancelled_reason TEXT,
    expired_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    version INTEGER NOT NULL DEFAULT 1
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_reference ON payments(payment_reference) WHERE deleted_at IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_idempotency ON payments(idempotency_key) WHERE idempotency_key IS NOT NULL AND deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_payments_student_id ON payments(student_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_payments_invoice_id ON payments(invoice_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_payments_payment_date ON payments(payment_date) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_payments_created_at ON payments(created_at) WHERE deleted_at IS NULL;

-- ============================================================
-- Payment Attempts
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE CASCADE,
    attempt_number INTEGER NOT NULL DEFAULT 1,
    channel VARCHAR(50) NOT NULL,
    method VARCHAR(50) NOT NULL,
    provider VARCHAR(100),
    gateway_transaction_id VARCHAR(255),
    authorization_id VARCHAR(255),
    amount NUMERIC(14,2) NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'INR',
    status VARCHAR(20) NOT NULL CHECK (status IN ('initiated', 'pending', 'succeeded', 'failed', 'expired', 'cancelled')),
    failure_reason TEXT,
    failure_code VARCHAR(50),
    gateway_request JSONB,
    gateway_response JSONB,
    signature_valid BOOLEAN,
    performed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    ip_address VARCHAR(45),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payment_attempts_payment_id ON payment_attempts(payment_id);
CREATE INDEX IF NOT EXISTS idx_payment_attempts_status ON payment_attempts(status);
CREATE INDEX IF NOT EXISTS idx_payment_attempts_created_at ON payment_attempts(created_at);

-- ============================================================
-- Payment Allocations
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_allocations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE CASCADE,
    invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE RESTRICT,
    amount NUMERIC(14,2) NOT NULL,
    allocated_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
    outstanding_before_allocation NUMERIC(14,2) NOT NULL DEFAULT 0,
    outstanding_after_allocation NUMERIC(14,2) NOT NULL DEFAULT 0,
    allocation_policy VARCHAR(20) NOT NULL DEFAULT 'auto' CHECK (allocation_policy IN ('auto', 'manual')),
    allocation_order INTEGER NOT NULL DEFAULT 0,
    notes TEXT,
    created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT chk_allocation_amount CHECK (allocated_amount >= 0),
    CONSTRAINT chk_allocation_not_exceed_payment CHECK (allocated_amount <= amount)
);

CREATE INDEX IF NOT EXISTS idx_payment_allocations_payment_id ON payment_allocations(payment_id);
CREATE INDEX IF NOT EXISTS idx_payment_allocations_invoice_id ON payment_allocations(invoice_id);
CREATE INDEX IF NOT EXISTS idx_payment_allocations_active ON payment_allocations(deleted_at IS NULL);

-- ============================================================
-- Receipts
-- ============================================================
CREATE TABLE IF NOT EXISTS receipts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    receipt_number VARCHAR(50) NOT NULL,
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE RESTRICT,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
    academic_year_id UUID REFERENCES academic_years(id) ON DELETE SET NULL,
    financial_year_id UUID REFERENCES financial_years(id) ON DELETE SET NULL,
    receipt_date DATE NOT NULL DEFAULT CURRENT_DATE,
    total_amount NUMERIC(14,2) NOT NULL,
    total_allocated NUMERIC(14,2) NOT NULL DEFAULT 0,
    payment_method VARCHAR(50) NOT NULL,
    collection_channel VARCHAR(50) NOT NULL,
    institution_name VARCHAR(255),
    student_name VARCHAR(255),
    student_admission_number VARCHAR(50),
    parent_name VARCHAR(255),
    notes TEXT,
    created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    version INTEGER NOT NULL DEFAULT 1
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_receipts_number ON receipts(receipt_number) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_receipts_payment_id ON receipts(payment_id);
CREATE INDEX IF NOT EXISTS idx_receipts_student_id ON receipts(student_id);
CREATE INDEX IF NOT EXISTS idx_receipts_receipt_date ON receipts(receipt_date);

-- ============================================================
-- Receipt Line Items
-- ============================================================
CREATE TABLE IF NOT EXISTS receipt_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    receipt_id UUID NOT NULL REFERENCES receipts(id) ON DELETE CASCADE,
    invoice_id UUID REFERENCES invoices(id) ON DELETE SET NULL,
    description VARCHAR(500) NOT NULL,
    amount NUMERIC(14,2) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_receipt_lines_receipt_id ON receipt_lines(receipt_id);
CREATE INDEX IF NOT EXISTS idx_receipt_lines_invoice_id ON receipt_lines(invoice_id);

-- ============================================================
-- Refunds
-- ============================================================
CREATE TABLE IF NOT EXISTS refunds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    refund_number VARCHAR(50) NOT NULL,
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE RESTRICT,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
    invoice_id UUID REFERENCES invoices(id) ON DELETE SET NULL,
    refund_type VARCHAR(20) NOT NULL CHECK (refund_type IN ('full', 'partial', 'gateway', 'offline')),
    reason TEXT NOT NULL,
    refund_amount NUMERIC(14,2) NOT NULL,
    refund_method VARCHAR(50) NOT NULL,
    refund_channel VARCHAR(50) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending_approval', 'approved', 'processed', 'completed', 'rejected', 'cancelled')),
    approved_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    approved_at TIMESTAMPTZ,
    processed_at TIMESTAMPTZ,
    gateway_refund_id VARCHAR(255),
    gateway_response JSONB,
    notes TEXT,
    created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    version INTEGER NOT NULL DEFAULT 1
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_refunds_number ON refunds(refund_number) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_refunds_payment_id ON refunds(payment_id);
CREATE INDEX IF NOT EXISTS idx_refunds_student_id ON refunds(student_id);
CREATE INDEX IF NOT EXISTS idx_refunds_invoice_id ON refunds(invoice_id);
CREATE INDEX IF NOT EXISTS idx_refunds_status ON refunds(status) WHERE deleted_at IS NULL;

-- ============================================================
-- Refund Line Items
-- ============================================================
CREATE TABLE IF NOT EXISTS refund_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    refund_id UUID NOT NULL REFERENCES refunds(id) ON DELETE CASCADE,
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE RESTRICT,
    allocation_id UUID REFERENCES payment_allocations(id) ON DELETE SET NULL,
    invoice_id UUID REFERENCES invoices(id) ON DELETE SET NULL,
    description VARCHAR(500) NOT NULL,
    amount NUMERIC(14,2) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_refund_lines_refund_id ON refund_lines(refund_id);
CREATE INDEX IF NOT EXISTS idx_refund_lines_payment_id ON refund_lines(payment_id);

-- ============================================================
-- Payment Audit Log
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID REFERENCES payments(id) ON DELETE CASCADE,
    refund_id UUID REFERENCES refunds(id) ON DELETE CASCADE,
    allocation_id UUID REFERENCES payment_allocations(id) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL,
    event_data JSONB DEFAULT '{}',
    performed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    performed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ip_address VARCHAR(45)
);

CREATE INDEX IF NOT EXISTS idx_payment_audit_payment_id ON payment_audit_log(payment_id);
CREATE INDEX IF NOT EXISTS idx_payment_audit_refund_id ON payment_audit_log(refund_id);
CREATE INDEX IF NOT EXISTS idx_payment_audit_allocation_id ON payment_audit_log(allocation_id);
CREATE INDEX IF NOT EXISTS idx_payment_audit_event_type ON payment_audit_log(event_type);
CREATE INDEX IF NOT EXISTS idx_payment_audit_performed_at ON payment_audit_log(performed_at);

-- ============================================================
-- Payment Number Sequences
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_sequences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    academic_year_id UUID REFERENCES academic_years(id) ON DELETE SET NULL,
    institution_name VARCHAR(255) NOT NULL,
    year_prefix VARCHAR(10) NOT NULL,
    last_payment_number INTEGER NOT NULL DEFAULT 0,
    last_receipt_number INTEGER NOT NULL DEFAULT 0,
    last_refund_number INTEGER NOT NULL DEFAULT 0,
    payment_prefix_format VARCHAR(50) NOT NULL DEFAULT 'PAY-{YYYY}-{SEQ}',
    receipt_prefix_format VARCHAR(50) NOT NULL DEFAULT 'RCPT-{YYYY}-{SEQ}',
    refund_prefix_format VARCHAR(50) NOT NULL DEFAULT 'REF-{YYYY}-{SEQ}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_payment_sequences_key ON payment_sequences(institution_name, year_prefix, academic_year_id);

-- ============================================================
-- Payment Summary Cache (Denormalized for performance)
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_summaries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    academic_year_id UUID REFERENCES academic_years(id) ON DELETE SET NULL,
    financial_year_id UUID REFERENCES financial_years(id) ON DELETE SET NULL,
    total_paid NUMERIC(14,2) NOT NULL DEFAULT 0,
    total_refunded NUMERIC(14,2) NOT NULL DEFAULT 0,
    total_outstanding NUMERIC(14,2) NOT NULL DEFAULT 0,
    payment_count INTEGER NOT NULL DEFAULT 0,
    refund_count INTEGER NOT NULL DEFAULT 0,
    last_payment_date DATE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_payment_summary_positive CHECK (total_paid >= 0),
    CONSTRAINT chk_payment_summary_refunded CHECK (total_refunded >= 0)
);

CREATE INDEX IF NOT EXISTS idx_payment_summary_student ON payment_summaries(student_id);
CREATE INDEX IF NOT EXISTS idx_payment_summary_academic_year ON payment_summaries(academic_year_id);
CREATE INDEX IF NOT EXISTS idx_payment_summary_financial_year ON payment_summaries(financial_year_id);

-- ============================================================
-- RLS Policies - Payment Methods
-- ============================================================
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS payment_method_select ON payment_methods FOR SELECT USING (deleted_at IS NULL);
CREATE POLICY IF NOT EXISTS payment_method_insert ON payment_methods FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_method_update ON payment_methods FOR UPDATE USING (deleted_at IS NULL) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_method_delete ON payment_methods FOR DELETE USING (deleted_at IS NULL) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Payment Instruments
-- ============================================================
ALTER TABLE payment_instruments ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS payment_instrument_select ON payment_instruments FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS payment_instrument_insert ON payment_instruments FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_instrument_update ON payment_instruments FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_instrument_delete ON payment_instruments FOR DELETE USING (true) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Payments
-- ============================================================
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS payment_select ON payments FOR SELECT USING (deleted_at IS NULL);
CREATE POLICY IF NOT EXISTS payment_insert ON payments FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_update ON payments FOR UPDATE USING (deleted_at IS NULL) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_delete ON payments FOR DELETE USING (deleted_at IS NULL) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Payment Attempts
-- ============================================================
ALTER TABLE payment_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS payment_attempt_select ON payment_attempts FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS payment_attempt_insert ON payment_attempts FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_attempt_update ON payment_attempts FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_attempt_delete ON payment_attempts FOR DELETE USING (true) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Payment Allocations
-- ============================================================
ALTER TABLE payment_allocations ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS payment_allocation_select ON payment_allocations FOR SELECT USING (deleted_at IS NULL);
CREATE POLICY IF NOT EXISTS payment_allocation_insert ON payment_allocations FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_allocation_update ON payment_allocations FOR UPDATE USING (deleted_at IS NULL) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_allocation_delete ON payment_allocations FOR DELETE USING (deleted_at IS NULL) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Receipts
-- ============================================================
ALTER TABLE receipts ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS receipt_select ON receipts FOR SELECT USING (deleted_at IS NULL);
CREATE POLICY IF NOT EXISTS receipt_insert ON receipts FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS receipt_update ON receipts FOR UPDATE USING (deleted_at IS NULL) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS receipt_delete ON receipts FOR DELETE USING (deleted_at IS NULL) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Receipt Lines
-- ============================================================
ALTER TABLE receipt_lines ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS receipt_line_select ON receipt_lines FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS receipt_line_insert ON receipt_lines FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS receipt_line_update ON receipt_lines FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS receipt_line_delete ON receipt_lines FOR DELETE USING (true) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Refunds
-- ============================================================
ALTER TABLE refunds ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS refund_select ON refunds FOR SELECT USING (deleted_at IS NULL);
CREATE POLICY IF NOT EXISTS refund_insert ON refunds FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS refund_update ON refunds FOR UPDATE USING (deleted_at IS NULL) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS refund_delete ON refunds FOR DELETE USING (deleted_at IS NULL) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Refund Lines
-- ============================================================
ALTER TABLE refund_lines ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS refund_line_select ON refund_lines FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS refund_line_insert ON refund_lines FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS refund_line_update ON refund_lines FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS refund_line_delete ON refund_lines FOR DELETE USING (true) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Payment Audit Log
-- ============================================================
ALTER TABLE payment_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS payment_audit_log_select ON payment_audit_log FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS payment_audit_log_insert ON payment_audit_log FOR INSERT WITH CHECK (true);

-- ============================================================
-- RLS Policies - Payment Sequences
-- ============================================================
ALTER TABLE payment_sequences ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS payment_sequence_select ON payment_sequences FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS payment_sequence_insert ON payment_sequences FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_sequence_update ON payment_sequences FOR UPDATE USING (true) WITH CHECK (true);

-- ============================================================
-- RLS Policies - Payment Summaries
-- ============================================================
ALTER TABLE payment_summaries ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS payment_summary_select ON payment_summaries FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS payment_summary_insert ON payment_summaries FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_summary_update ON payment_summaries FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS payment_summary_delete ON payment_summaries FOR DELETE USING (true) WITH CHECK (true);

-- ============================================================
-- Updates trigger for payments
-- ============================================================
CREATE OR REPLACE FUNCTION update_payment_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.version = COALESCE(NEW.version, 1) + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_payments_update_timestamp ON payments;
CREATE TRIGGER trg_payments_update_timestamp
    BEFORE UPDATE ON payments
    FOR EACH ROW
    EXECUTE FUNCTION update_payment_timestamps();

CREATE OR REPLACE FUNCTION update_payment_allocation_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.version = COALESCE(NEW.version, 1) + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_payment_allocations_update_timestamp ON payment_allocations;
CREATE TRIGGER trg_payment_allocations_update_timestamp
    BEFORE UPDATE ON payment_allocations
    FOR EACH ROW
    EXECUTE FUNCTION update_payment_allocation_timestamps();

CREATE OR REPLACE FUNCTION update_payment_sequence_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_payment_sequences_update_timestamp ON payment_sequences;
CREATE TRIGGER trg_payment_sequences_update_timestamp
    BEFORE UPDATE ON payment_sequences
    FOR EACH ROW
    EXECUTE FUNCTION update_payment_sequence_timestamps();

CREATE OR REPLACE FUNCTION update_receipt_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.version = COALESCE(NEW.version, 1) + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_receipts_update_timestamp ON receipts;
CREATE TRIGGER trg_receipts_update_timestamp
    BEFORE UPDATE ON receipts
    FOR EACH ROW
    EXECUTE FUNCTION update_receipt_timestamps();

CREATE OR REPLACE FUNCTION update_refund_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.version = COALESCE(NEW.version, 1) + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_refunds_update_timestamp ON refunds;
CREATE TRIGGER trg_refunds_update_timestamp
    BEFORE UPDATE ON refunds
    FOR EACH ROW
    EXECUTE FUNCTION update_refund_timestamps();

CREATE OR REPLACE FUNCTION update_payment_summary_timestamps()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_payment_summaries_update_timestamp ON payment_summaries;
CREATE TRIGGER trg_payment_summaries_update_timestamp
    BEFORE UPDATE ON payment_summaries
    FOR EACH ROW
    EXECUTE FUNCTION update_payment_summary_timestamps();