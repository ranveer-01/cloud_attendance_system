const demoAccounts = [
  ['faculty-1', 'Dr. Meera Kapoor', 'faculty@demo.com', 'faculty', 'FAC-0142', 'Computer Science & Engineering', 'faculty123'],
  ['student-1', 'Ranveer Singh', 'student@demo.com', 'student', '102303001', 'B.E. Computer Engineering', 'student123'],
  ['admin-1', 'Neha Malhotra', 'admin@demo.com', 'admin', 'ADM-0001', 'Academic Administration', 'admin123'],
]

export const demoLoginOptions = Object.freeze(demoAccounts.map(([, , email, role, , , password]) => ({
  email, role, password,
})))

const studentNames = [
  'Manshaan Singh', 'Harmanjot Singh', 'Aanya Sharma', 'Vivaan Gupta', 'Ishita Bansal',
  'Arjun Mehta', 'Simran Kaur', 'Kabir Sethi', 'Diya Verma', 'Rohan Arora',
  'Navya Gill', 'Aditya Rao', 'Anika Jain', 'Riya Chawla', 'Dev Khanna',
  'Mehak Joshi', 'Amrit Dhillon', 'Tara Nair', 'Nikhil Sood', 'Avni Grewal',
  'Samar Bhatia', 'Sneha Mittal', 'Yuvraj Sidhu', 'Ritika Ahuja', 'Aarav Goel',
  'Kiara Anand', 'Jasleen Kaur', 'Karan Puri', 'Myra Walia', 'Manav Jain', 'Zoya Suri',
]

const departments = { computing: 'Computer Science & Engineering', mathematics: 'Mathematics' }
const catalog = [
  ['cloud', 'UCS531', 'Cloud Computing', 'COE 4A', departments.computing, 'faculty-1', 'Lecture Hall B-201', 'Distributed systems, virtualization, and cloud application architecture.'],
  ['database', 'UCS503', 'Database Management Systems', 'COE 4B', departments.computing, 'faculty-1', 'Lecture Hall C-104', 'Relational data models, SQL, transactions, and database design.'],
  ['systems', 'UCS510', 'Operating Systems', 'COE 4A', departments.computing, 'faculty-1', 'Lecture Hall B-204', 'Process scheduling, memory management, and operating system primitives.'],
  ['math', 'UTA013', 'Mathematics', 'COE 4C', departments.mathematics, 'faculty-2', 'Lecture Hall A-103', 'Linear algebra, probability, and applied mathematical methods.'],
]

function dateBefore(days, hour) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  date.setHours(hour, 0, 0, 0)
  return date.toISOString()
}

export function createMockData() {
  const accounts = [
    ...demoAccounts,
    ['faculty-2', 'Dr. Raghav Menon', 'raghav.menon@example.edu', 'faculty', 'FAC-0219', departments.mathematics, null],
    ...studentNames.map((name, i) => [
      `student-${i + 2}`, name, `${name.toLowerCase().replace(' ', '.')}${i + 2}@example.edu`,
      'student', String(102303002 + i), i < 24 ? 'B.E. Computer Engineering' : 'B.E. Computer Science',
      null,
    ]),
  ]
  const term = new Date().getMonth() < 6 ? 'Even semester' : 'Odd semester'
  const users = accounts.map(([id, name, email, role, reference, department]) => ({
    id, name, email, role, reference, department, active: true,
  }))
  const courses = catalog.map(([id, code, title, section, department, facultyId, location, description]) => ({
    id, code, title, section, department, facultyId, location, description, term, active: true,
  }))
  const passwords = Object.fromEntries(accounts.filter(account => account[6]).map(account => [account[0], account[6]]))
  const enrollments = courses.flatMap((course, courseIndex) =>
    users.filter(user => user.role === 'student').flatMap((student, studentIndex) => (
      studentIndex > 2 && (studentIndex + courseIndex * 3) % 7 < 2 ? [] : [{
        id: `${course.id}-${student.id}`, courseId: course.id, studentId: student.id,
        enrolledAt: dateBefore(53, 9), active: true,
      }]
    )),
  )
  const sessions = courses.flatMap((course, courseIndex) => Array.from({ length: 10 }, (_, i) => {
    const startedAt = dateBefore(1 + courseIndex % 2 + i * 4, 9 + courseIndex)
    const endedAt = new Date(Date.parse(startedAt) + 50 * 60_000).toISOString()
    return {
      id: `${course.id}-session-${10 - i}`,
      courseId: course.id,
      facultyId: course.facultyId,
      title: `Lecture ${10 - i}`,
      startedAt,
      endedAt,
      expiresAt: new Date(Date.parse(startedAt) + 60_000).toISOString(),
      token: null,
      studentIds: enrollments.filter(row => row.courseId === course.id).map(row => row.studentId),
    }
  }))
  const attendance = sessions.flatMap((session, sessionIndex) =>
    session.studentIds.flatMap((studentId, i) => {
      const lecture = sessionIndex % 10
      const course = Math.floor(sessionIndex / 10)
      const seed = (i * 19 + lecture * 13 + course * 7 + i * lecture * 3) % 100
      const present = studentId === 'student-1'
        ? lecture >= [1, 2, 4, 1][course]
        : seed >= (i % 8 === 3 ? 40 : 9 + i % 15)
      return present ? [{
        id: `${session.id}-${studentId}`,
        sessionId: session.id,
        studentId,
        markedAt: new Date(Date.parse(session.startedAt) + ((i * 7) % 50 + 2) * 1000).toISOString(),
        method: 'qr',
      }] : []
    }),
  )
  return { users, courses, enrollments, sessions, attendance, passwords, resets: {} }
}
