import './App.css'
import Student from './components/Student'

function App() {
  const students = [
    { name: 'Aarav Sharma', age: 20, course: 'Computer Science' },
    { name: 'Meera Patel', age: 22, course: 'Cybersecurity' },
    { name: 'Rohit Verma', age: 21, course: 'AI & ML' },
  ]

  return (
    <main className="app-container">
      <header>
        <h1>Student Roster</h1>
        <p>Meet our talented learners</p>
      </header>

      <section className="students-grid">
        {students.map((student) => (
          <Student key={student.name} {...student} />
        ))}
      </section>
    </main>
  )
}

export default App
