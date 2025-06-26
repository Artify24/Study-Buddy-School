export interface Event {
  id: string
  type: string
  topic: string
  place: string
  date: string
  isUpcoming: boolean
}

export const events: Event[] = [
  {
    id: "bootcamp-1",
    type: "Bootcamp",
    topic: "JOB OPPORTUNITIES IN IT",
    place: "RKDEMY THANE",
    date: "25TH JANUARY 2025",
    isUpcoming: true,
  },
  {
    id: "bootcamp-2",
    type: "Bootcamp",
    topic: "Get Job ready in 2025",
    place: "NEW HORIZON INSTITUTE OF TECHNOLOGY & MANAGEMENT, GHODBUNDER ROAD THANE",
    date: "SOFT SKILLS TRAINING IN THANE TECHSKILLS",
    isUpcoming: false,
  },
]
