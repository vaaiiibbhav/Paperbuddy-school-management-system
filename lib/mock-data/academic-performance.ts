// Sample data — there is no academic-records backend yet (scores/grades
// aren't tracked in Supabase in this phase). Deterministic and illustrative
// only; the Academic Performance page labels it clearly as sample data.

export interface ClassPerformance {
  className: string
  averageScore: number
  passRate: number
}

export interface SubjectPerformance {
  subject: string
  averageScore: number
}

export interface TermTrendPoint {
  term: string
  averageScore: number
}

export const classPerformance: ClassPerformance[] = [
  { className: 'Grade 1', averageScore: 78, passRate: 96 },
  { className: 'Grade 2', averageScore: 74, passRate: 93 },
  { className: 'Grade 3', averageScore: 81, passRate: 97 },
  { className: 'Grade 4', averageScore: 76, passRate: 91 },
  { className: 'Grade 5', averageScore: 88, passRate: 99 },
]

export const subjectPerformance: SubjectPerformance[] = [
  { subject: 'Mathematics', averageScore: 79 },
  { subject: 'Science', averageScore: 82 },
  { subject: 'English', averageScore: 85 },
  { subject: 'Social Studies', averageScore: 77 },
  { subject: 'Computer Science', averageScore: 88 },
]

export const termTrend: TermTrendPoint[] = [
  { term: 'Term 1', averageScore: 74 },
  { term: 'Term 2', averageScore: 77 },
  { term: 'Term 3', averageScore: 79 },
  { term: 'Term 4', averageScore: 81 },
]

export const atRiskStudentCount = 15
