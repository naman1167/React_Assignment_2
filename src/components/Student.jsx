const Student = ({ name, age, course }) => {
  return (
    <article className="student-card">
      <p>
        <strong>Name:</strong> {name}
      </p>
      <p>
        <strong>Age:</strong> {age}
      </p>
      <p>
        <strong>Course:</strong> {course}
      </p>
    </article>
  )
}

export default Student
