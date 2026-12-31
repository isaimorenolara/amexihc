import { boards, journalIssues, mexihcEditions } from './site'

/** The same data by year, for everything drawn on the 2006–2026 scale. */
export const newest = Number(mexihcEditions[0].year)
export const oldest = Number(mexihcEditions[mexihcEditions.length - 1].year)
export const editions = new Map(mexihcEditions.map((edition) => [Number(edition.year), edition]))
export const issues = new Map(journalIssues.map((issue) => [Number(issue.year), issue]))
export const firstIssue = Math.min(...issues.keys())

const [firstBoard, secondBoard, currentBoard] = boards

/** Years of each board, both included. `open`: the start of the current one is not on record. */
export const boardSpans = [
  { board: firstBoard, label: 'Primera mesa', from: 2011, to: 2011, open: false },
  { board: secondBoard, label: '2013–2021', from: 2013, to: 2021, open: false },
  { board: currentBoard, label: 'Mesa actual', from: 2022, to: newest, open: true },
]

export const boardAt = (year: number) => boardSpans.find((span) => year >= span.from && year <= span.to)
