export interface TemplateVariables {
  student_name: string
  amount_due: string
  due_date: string
  payment_link: string
}

const VARIABLE_PATTERN = /\{\{\s*(\w+)\s*\}\}/g

export function renderTemplate(template: string, variables: TemplateVariables): string {
  return template.replace(VARIABLE_PATTERN, (match, key: string) => {
    return key in variables ? variables[key as keyof TemplateVariables] : match
  })
}

export const DEFAULT_FEE_REMINDER_TEMPLATE =
  'Hi {{student_name}}, you have a pending fee of {{amount_due}} due on {{due_date}}. Pay now: {{payment_link}}'
