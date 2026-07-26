import { describe, it, expect } from 'vitest'
import { renderTemplate, DEFAULT_FEE_REMINDER_TEMPLATE } from './templates'
import type { TemplateVariables } from './templates'

describe('renderTemplate', () => {
  const variables: TemplateVariables = {
    student_name: 'Aarav Sharma',
    amount_due: '₹1,500',
    due_date: '25 Jul 2026',
    payment_link: 'https://pay.feeflow.dev/abc123',
  }

  it('replaces all four known variables', () => {
    const result = renderTemplate(
      'Hi {{student_name}}, {{amount_due}} due {{due_date}}. Pay: {{payment_link}}',
      variables
    )
    expect(result).toBe('Hi Aarav Sharma, ₹1,500 due 25 Jul 2026. Pay: https://pay.feeflow.dev/abc123')
  })

  it('replaces repeated occurrences of the same variable', () => {
    const result = renderTemplate('{{student_name}} - {{student_name}}', variables)
    expect(result).toBe('Aarav Sharma - Aarav Sharma')
  })

  it('leaves unknown placeholders untouched', () => {
    const result = renderTemplate('Hello {{unknown_field}}', variables)
    expect(result).toBe('Hello {{unknown_field}}')
  })

  it('tolerates extra whitespace inside the braces', () => {
    const result = renderTemplate('{{ student_name }}', variables)
    expect(result).toBe('Aarav Sharma')
  })

  it('returns a template unchanged when it has no variables', () => {
    const result = renderTemplate('No placeholders here.', variables)
    expect(result).toBe('No placeholders here.')
  })

  it('renders the default fee reminder template with all four variables filled in', () => {
    const result = renderTemplate(DEFAULT_FEE_REMINDER_TEMPLATE, variables)
    expect(result).not.toContain('{{')
    expect(result).toContain('Aarav Sharma')
    expect(result).toContain('₹1,500')
  })
})
