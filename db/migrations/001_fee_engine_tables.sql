-- Dynamic Fee Engine Database Schema
-- Generated for School Financial Management Platform

-- ============================================
-- Fee Categories
-- ============================================
CREATE TABLE IF NOT EXISTS fee_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_categories_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_categories_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_categories_code ON fee_categories(code);
CREATE INDEX IF NOT EXISTS idx_fee_categories_active ON fee_categories(is_active) WHERE deleted_at IS NULL;

-- ============================================
-- Fee Structures
-- ============================================
CREATE TABLE IF NOT EXISTS fee_structures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    category_id UUID NOT NULL REFERENCES fee_categories(id) ON DELETE RESTRICT,
    academic_year_id UUID,
    financial_year_id UUID,
    frequency VARCHAR(20) NOT NULL DEFAULT 'annual' CHECK (frequency IN ('one_time', 'monthly', 'quarterly', 'half_yearly', 'annual', 'custom')),
    effective_from DATE NOT NULL,
    effective_until DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'under_review', 'approved', 'published', 'active', 'retired', 'archived')),
    is_mandatory BOOLEAN NOT NULL DEFAULT FALSE,
    priority INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_structures_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_structures_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_structures_code ON fee_structures(code);
CREATE INDEX IF NOT EXISTS idx_fee_structures_category ON fee_structures(category_id);
CREATE INDEX IF NOT EXISTS idx_fee_structures_status ON fee_structures(status);
CREATE INDEX IF NOT EXISTS idx_fee_structures_active ON fee_structures(status, effective_from, effective_until) WHERE deleted_at IS NULL;

-- ============================================
-- Fee Structure Versions
-- ============================================
CREATE TABLE IF NOT EXISTS fee_structure_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_structure_id UUID NOT NULL REFERENCES fee_structures(id) ON DELETE CASCADE,
    version INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    frequency VARCHAR(20) NOT NULL,
    effective_from DATE NOT NULL,
    effective_until DATE,
    is_mandatory BOOLEAN NOT NULL DEFAULT FALSE,
    priority INTEGER NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'draft',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,

    CONSTRAINT fee_structure_versions_unique UNIQUE (fee_structure_id, version),
    CONSTRAINT fee_structure_versions_status CHECK (status IN ('draft', 'under_review', 'approved', 'published', 'active', 'retired', 'archived'))
);

CREATE INDEX IF NOT EXISTS idx_fee_structure_versions_structure ON fee_structure_versions(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_structure_versions_version ON fee_structure_versions(fee_structure_id, version);

-- ============================================
-- Fee Structure Components
-- ============================================
CREATE TABLE IF NOT EXISTS fee_structure_components (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_structure_id UUID NOT NULL REFERENCES fee_structures(id) ON DELETE CASCADE,
    fee_structure_version_id UUID REFERENCES fee_structure_versions(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL,
    component_type VARCHAR(20) NOT NULL CHECK (component_type IN ('base', 'optional', 'adjustment', 'discount', 'scholarship', 'penalty', 'outstanding', 'future_tax')),
    amount DECIMAL(14, 2) NOT NULL DEFAULT 0,
    percentage DECIMAL(5, 2),
    tax_applicable BOOLEAN NOT NULL DEFAULT FALSE,
    is_mandatory BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    effective_from DATE NOT NULL,
    effective_until DATE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_structure_components_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_structure_components_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_structure_components_structure ON fee_structure_components(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_structure_components_type ON fee_structure_components(component_type);

-- ============================================
-- Fee Plans
-- ============================================
CREATE TABLE IF NOT EXISTS fee_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    fee_structure_id UUID NOT NULL REFERENCES fee_structures(id) ON DELETE RESTRICT,
    description TEXT,
    installment_count INTEGER NOT NULL DEFAULT 1 CHECK (installment_count >= 1),
    due_date_type VARCHAR(20) NOT NULL DEFAULT 'fixed' CHECK (due_date_type IN ('fixed', 'relative', 'custom')),
    due_day INTEGER CHECK (due_day BETWEEN 1 AND 31),
    grace_period_days INTEGER NOT NULL DEFAULT 0 CHECK (grace_period_days >= 0),
    penalty_applicable BOOLEAN NOT NULL DEFAULT FALSE,
    penalty_amount DECIMAL(14, 2),
    penalty_frequency VARCHAR(20) CHECK (penalty_frequency IN ('daily', 'weekly', 'monthly')),
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'published', 'active', 'retired', 'archived')),
    effective_from DATE NOT NULL,
    effective_until DATE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_plans_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_plans_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_plans_structure ON fee_plans(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_plans_status ON fee_plans(status);

-- ============================================
-- Fee Plan Installments
-- ============================================
CREATE TABLE IF NOT EXISTS fee_plan_installments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_plan_id UUID NOT NULL REFERENCES fee_plans(id) ON DELETE CASCADE,
    installment_number INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    due_date_type VARCHAR(20) NOT NULL DEFAULT 'fixed',
    due_day INTEGER CHECK (due_day BETWEEN 1 AND 31),
    months_offset INTEGER NOT NULL DEFAULT 0,
    amount DECIMAL(14, 2),
    percentage DECIMAL(5, 2),
    penalty_applicable BOOLEAN NOT NULL DEFAULT FALSE,
    grace_period_days INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_plan_installments_unique UNIQUE (fee_plan_id, installment_number),
    CONSTRAINT fee_plan_installments_name_not_empty CHECK (TRIM(name) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_plan_installments_plan ON fee_plan_installments(fee_plan_id);

-- ============================================
-- Fee Rules
-- ============================================
CREATE TABLE IF NOT EXISTS fee_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    fee_structure_id UUID REFERENCES fee_structures(id) ON DELETE SET NULL,
    rule_type VARCHAR(30) NOT NULL CHECK (rule_type IN ('applicability', 'discount', 'concession', 'scholarship', 'tax', 'penalty', 'priority')),
    condition_logic VARCHAR(10) NOT NULL DEFAULT 'AND' CHECK (condition_logic IN ('AND', 'OR')),
    priority INTEGER NOT NULL DEFAULT 0,
    effective_from DATE NOT NULL,
    effective_until DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'under_review', 'approved', 'published', 'active', 'retired', 'archived')),
    is_system BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_rules_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_rules_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_rules_code ON fee_rules(code);
CREATE INDEX IF NOT EXISTS idx_fee_rules_structure ON fee_rules(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_rules_type ON fee_rules(rule_type);
CREATE INDEX IF NOT EXISTS idx_fee_rules_status ON fee_rules(status);
CREATE INDEX IF NOT EXISTS idx_fee_rules_active ON fee_rules(status, effective_from, effective_until) WHERE deleted_at IS NULL;

-- ============================================
-- Fee Rule Conditions
-- ============================================
CREATE TABLE IF NOT EXISTS fee_rule_conditions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_rule_id UUID NOT NULL REFERENCES fee_rules(id) ON DELETE CASCADE,
    field_name VARCHAR(100) NOT NULL,
    operator VARCHAR(20) NOT NULL CHECK (operator IN ('equals', 'not_equals', 'greater_than', 'less_than', 'greater_than_or_equal', 'less_than_or_equal', 'in', 'not_in', 'contains', 'starts_with', 'ends_with', 'is_null', 'is_not_null', 'between')),
    field_value TEXT,
    field_value_low TEXT,
    field_value_high TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_rule_conditions_field_not_empty CHECK (TRIM(field_name) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_rule_conditions_rule ON fee_rule_conditions(fee_rule_id);

-- ============================================
-- Fee Discounts
-- ============================================
CREATE TABLE IF NOT EXISTS fee_discounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    fee_structure_id UUID REFERENCES fee_structures(id) ON DELETE SET NULL,
    discount_type VARCHAR(20) NOT NULL CHECK (discount_type IN ('fixed', 'percentage')),
    value DECIMAL(14, 2) NOT NULL CHECK (value >= 0),
    max_discount_amount DECIMAL(14, 2),
    applicable_scope VARCHAR(20) NOT NULL DEFAULT 'structure' CHECK (applicable_scope IN ('structure', 'component', 'plan')),
    effective_from DATE NOT NULL,
    effective_until DATE,
    require_approval BOOLEAN NOT NULL DEFAULT TRUE,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'published', 'active', 'retired', 'archived')),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_discounts_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_discounts_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_discounts_structure ON fee_discounts(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_discounts_code ON fee_discounts(code);

-- ============================================
-- Fee Scholarships
-- ============================================
CREATE TABLE IF NOT EXISTS fee_scholarships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    scholarship_type VARCHAR(50) NOT NULL,
    fee_structure_id UUID REFERENCES fee_structures(id) ON DELETE SET NULL,
    criteria TEXT,
    discount_type VARCHAR(20) NOT NULL DEFAULT 'percentage' CHECK (discount_type IN ('fixed', 'percentage')),
    discount_value DECIMAL(14, 2) NOT NULL CHECK (discount_value >= 0),
    max_discount_amount DECIMAL(14, 2),
    requires_approval BOOLEAN NOT NULL DEFAULT TRUE,
    approval_workflow VARCHAR(100),
    effective_from DATE NOT NULL,
    effective_until DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'published', 'active', 'retired', 'archived')),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_scholarships_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_scholarships_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_scholarships_structure ON fee_scholarships(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_scholarships_code ON fee_scholarships(code);

-- ============================================
-- Fee Concessions
-- ============================================
CREATE TABLE IF NOT EXISTS fee_concessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    concession_type VARCHAR(50) NOT NULL,
    fee_structure_id UUID REFERENCES fee_structures(id) ON DELETE SET NULL,
    discount_type VARCHAR(20) NOT NULL DEFAULT 'fixed' CHECK (discount_type IN ('fixed', 'percentage')),
    value DECIMAL(14, 2) NOT NULL CHECK (value >= 0),
    requires_approval BOOLEAN NOT NULL DEFAULT TRUE,
    approval_workflow VARCHAR(100),
    effective_from DATE NOT NULL,
    effective_until DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'published', 'active', 'retired', 'archived')),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_concessions_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_concessions_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_concessions_structure ON fee_concessions(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_concessions_code ON fee_concessions(code);

-- ============================================
-- Fee Tax Rules
-- ============================================
CREATE TABLE IF NOT EXISTS fee_tax_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    tax_type VARCHAR(20) NOT NULL CHECK (tax_type IN ('gst', 'vat', 'service_tax', 'swachh_bharat', 'education_cess', 'custom')),
    rate DECIMAL(5, 2) NOT NULL CHECK (rate >= 0),
    applies_to VARCHAR(20) NOT NULL DEFAULT 'all' CHECK (applies_to IN ('all', 'base', 'optional', 'adjustment')),
    fee_structure_id UUID REFERENCES fee_structures(id) ON DELETE SET NULL,
    effective_from DATE NOT NULL,
    effective_until DATE,
    is_compound BOOLEAN NOT NULL DEFAULT FALSE,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'published', 'active', 'retired', 'archived')),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_tax_rules_name_not_empty CHECK (TRIM(name) <> ''),
    CONSTRAINT fee_tax_rules_code_not_empty CHECK (TRIM(code) <> '')
);

CREATE INDEX IF NOT EXISTS idx_fee_tax_rules_structure ON fee_tax_rules(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_tax_rules_code ON fee_tax_rules(code);

-- ============================================
-- Fee Class-Wise Fees
-- ============================================
CREATE TABLE IF NOT EXISTS fee_class_wise_fees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_structure_id UUID NOT NULL REFERENCES fee_structures(id) ON DELETE CASCADE,
    class_id UUID NOT NULL,
    effective_from DATE NOT NULL,
    effective_until DATE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_class_wise_fees_unique UNIQUE (fee_structure_id, class_id)
);

CREATE INDEX IF NOT EXISTS idx_fee_class_wise_fees_structure ON fee_class_wise_fees(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_class_wise_fees_class ON fee_class_wise_fees(class_id);

-- ============================================
-- Fee Grade-Wise Fees
-- ============================================
CREATE TABLE IF NOT EXISTS fee_grade_wise_fees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_structure_id UUID NOT NULL REFERENCES fee_structures(id) ON DELETE CASCADE,
    grade_id UUID NOT NULL,
    effective_from DATE NOT NULL,
    effective_until DATE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_grade_wise_fees_unique UNIQUE (fee_structure_id, grade_id)
);

CREATE INDEX IF NOT EXISTS idx_fee_grade_wise_fees_structure ON fee_grade_wise_fees(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_grade_wise_fees_grade ON fee_grade_wise_fees(grade_id);

-- ============================================
-- Fee Academic Year Mappings
-- ============================================
CREATE TABLE IF NOT EXISTS fee_academic_year_mappings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_structure_id UUID NOT NULL REFERENCES fee_structures(id) ON DELETE CASCADE,
    academic_year_id UUID NOT NULL,
    effective_from DATE NOT NULL,
    effective_until DATE,
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_academic_year_mappings_unique UNIQUE (fee_structure_id, academic_year_id)
);

CREATE INDEX IF NOT EXISTS idx_fee_academic_year_mappings_structure ON fee_academic_year_mappings(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_academic_year_mappings_year ON fee_academic_year_mappings(academic_year_id);

-- ============================================
-- Fee Financial Year Mappings
-- ============================================
CREATE TABLE IF NOT EXISTS fee_financial_year_mappings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_structure_id UUID NOT NULL REFERENCES fee_structures(id) ON DELETE CASCADE,
    financial_year_id UUID NOT NULL,
    effective_from DATE NOT NULL,
    effective_until DATE,
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_financial_year_mappings_unique UNIQUE (fee_structure_id, financial_year_id)
);

CREATE INDEX IF NOT EXISTS idx_fee_financial_year_mappings_structure ON fee_financial_year_mappings(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_financial_year_mappings_year ON fee_financial_year_mappings(financial_year_id);

-- ============================================
-- Fee Assignments
-- ============================================
CREATE TABLE IF NOT EXISTS fee_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_structure_id UUID NOT NULL REFERENCES fee_structures(id) ON DELETE RESTRICT,
    fee_plan_id UUID REFERENCES fee_plans(id) ON DELETE SET NULL,
    student_id UUID,
    class_id UUID,
    grade_id UUID,
    section_id UUID,
    academic_year_id UUID NOT NULL,
    financial_year_id UUID NOT NULL,
    assignment_type VARCHAR(20) NOT NULL DEFAULT 'automatic' CHECK (assignment_type IN ('automatic', 'manual', 'bulk', 'waiver')),
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'completed', 'waived', 'archived')),
    effective_from DATE NOT NULL,
    effective_until DATE,
    assigned_by UUID NOT NULL,
    assignment_reason TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    version INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT fee_assignments_active_dates CHECK (effective_until IS NULL OR effective_until >= effective_from)
);

CREATE INDEX IF NOT EXISTS idx_fee_assignments_structure ON fee_assignments(fee_structure_id);
CREATE INDEX IF NOT EXISTS idx_fee_assignments_student ON fee_assignments(student_id);
CREATE INDEX IF NOT EXISTS idx_fee_assignments_class ON fee_assignments(class_id);
CREATE INDEX IF NOT EXISTS idx_fee_assignments_status ON fee_assignments(status);
CREATE INDEX IF NOT EXISTS idx_fee_assignments_active ON fee_assignments(status, effective_from) WHERE deleted_at IS NULL;

-- ============================================
-- Fee Assignment History
-- ============================================
CREATE TABLE IF NOT EXISTS fee_assignment_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_assignment_id UUID NOT NULL REFERENCES fee_assignments(id) ON DELETE CASCADE,
    action VARCHAR(30) NOT NULL CHECK (action IN ('created', 'updated', 'suspended', 'resumed', 'waived', 'archived', 'status_changed')),
    old_status VARCHAR(20),
    new_status VARCHAR(20),
    reason TEXT,
    performed_by UUID NOT NULL,
    performed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    metadata JSONB DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_fee_assignment_history_assignment ON fee_assignment_history(fee_assignment_id);
CREATE INDEX IF NOT EXISTS idx_fee_assignment_history_action ON fee_assignment_history(action);

-- ============================================
-- Fee Assignment Duplicate Constraint
-- ============================================
CREATE UNIQUE INDEX IF NOT EXISTS idx_fee_assignments_unique_active
ON fee_assignments (fee_structure_id, student_id, academic_year_id)
WHERE status = 'active' AND deleted_at IS NULL;

-- ============================================
-- Audit Logging Table for Fee Engine
-- ============================================
CREATE TABLE IF NOT EXISTS fee_engine_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID NOT NULL,
    action VARCHAR(30) NOT NULL CHECK (action IN ('created', 'updated', 'deleted', 'published', 'retired', 'version_created', 'status_changed')),
    old_values JSONB,
    new_values JSONB,
    reason TEXT,
    performed_by UUID NOT NULL,
    performed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    correlation_id UUID,
    metadata JSONB DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_fee_engine_audit_entity ON fee_engine_audit_log(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_fee_engine_audit_performed_by ON fee_engine_audit_log(performed_by);
CREATE INDEX IF NOT EXISTS idx_fee_engine_audit_timestamp ON fee_engine_audit_log(performed_at);

-- ============================================
-- Row Level Security Policies
-- ============================================

-- Enable RLS on all fee engine tables
ALTER TABLE fee_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_structures ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_structure_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_structure_components ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_plan_installments ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_rule_conditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_discounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_scholarships ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_concessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_tax_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_class_wise_fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_grade_wise_fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_academic_year_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_financial_year_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_assignment_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_engine_audit_log ENABLE ROW LEVEL SECURITY;

-- Read policies (authenticated users can read)
CREATE POLICY fee_categories_read ON fee_categories FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_structures_read ON fee_structures FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_structure_versions_read ON fee_structure_versions FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_structure_components_read ON fee_structure_components FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_plans_read ON fee_plans FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_plan_installments_read ON fee_plan_installments FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_rules_read ON fee_rules FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_rule_conditions_read ON fee_rule_conditions FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_discounts_read ON fee_discounts FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_scholarships_read ON fee_scholarships FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_concessions_read ON fee_concessions FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_tax_rules_read ON fee_tax_rules FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_class_wise_fees_read ON fee_class_wise_fees FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_grade_wise_fees_read ON fee_grade_wise_fees FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_academic_year_mappings_read ON fee_academic_year_mappings FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_financial_year_mappings_read ON fee_financial_year_mappings FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_assignments_read ON fee_assignments FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_assignment_history_read ON fee_assignment_history FOR SELECT TO authenticated USING (true);
CREATE POLICY fee_engine_audit_log_read ON fee_engine_audit_log FOR SELECT TO authenticated USING (true);

-- Write policies (admin roles only)
CREATE POLICY fee_categories_insert ON fee_categories FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structures_insert ON fee_structures FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structure_versions_insert ON fee_structure_versions FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structure_components_insert ON fee_structure_components FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_plans_insert ON fee_plans FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_plan_installments_insert ON fee_plan_installments FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_rules_insert ON fee_rules FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_rule_conditions_insert ON fee_rule_conditions FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_discounts_insert ON fee_discounts FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_scholarships_insert ON fee_scholarships FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_concessions_insert ON fee_concessions FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_tax_rules_insert ON fee_tax_rules FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_class_wise_fees_insert ON fee_class_wise_fees FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_grade_wise_fees_insert ON fee_grade_wise_fees FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_academic_year_mappings_insert ON fee_academic_year_mappings FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_financial_year_mappings_insert ON fee_financial_year_mappings FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_assignments_insert ON fee_assignments FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT'));
CREATE POLICY fee_assignment_history_insert ON fee_assignment_history FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT'));

-- Update policies (admin roles only)
CREATE POLICY fee_categories_update ON fee_categories FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structures_update ON fee_structures FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structure_versions_update ON fee_structure_versions FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structure_components_update ON fee_structure_components FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_plans_update ON fee_plans FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_plan_installments_update ON fee_plan_installments FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_rules_update ON fee_rules FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_rule_conditions_update ON fee_rule_conditions FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_discounts_update ON fee_discounts FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_scholarships_update ON fee_scholarships FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_concessions_update ON fee_concessions FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_tax_rules_update ON fee_tax_rules FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_class_wise_fees_update ON fee_class_wise_fees FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_grade_wise_fees_update ON fee_grade_wise_fees FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_academic_year_mappings_update ON fee_academic_year_mappings FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_financial_year_mappings_update ON fee_financial_year_mappings FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_assignments_update ON fee_assignments FOR UPDATE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT'));

-- Delete policies (admin roles only, soft delete)
CREATE POLICY fee_categories_delete ON fee_categories FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structures_delete ON fee_structures FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structure_versions_delete ON fee_structure_versions FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_structure_components_delete ON fee_structure_components FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_plans_delete ON fee_plans FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_plan_installments_delete ON fee_plan_installments FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_rules_delete ON fee_rules FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_rule_conditions_delete ON fee_rule_conditions FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_discounts_delete ON fee_discounts FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_scholarships_delete ON fee_scholarships FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_concessions_delete ON fee_concessions FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_tax_rules_delete ON fee_tax_rules FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_class_wise_fees_delete ON fee_class_wise_fees FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_grade_wise_fees_delete ON fee_grade_wise_fees FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_academic_year_mappings_delete ON fee_academic_year_mappings FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_financial_year_mappings_delete ON fee_financial_year_mappings FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));
CREATE POLICY fee_assignments_delete ON fee_assignments FOR DELETE TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN'));

-- Audit log policy (read-only for authenticated, insert only by service)
CREATE POLICY fee_engine_audit_log_insert ON fee_engine_audit_log FOR INSERT TO authenticated WITH CHECK (auth.jwt() ->> 'role' IN ('SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT'));