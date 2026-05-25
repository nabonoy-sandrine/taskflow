
import { Link } from 'react-router-dom'

function TaskCard({ task }) {
  return (
    <Link to={`/task/${task.id}`} style={{ textDecoration: "none", color: "black" }}>
      <div style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        margin: "10px",
        backgroundColor: "#f9f9f9",
        cursor: "pointer"
      }}>
        <h2>{task.titre}</h2>
        <p>{task.description}</p>
        <p>Statut : <strong>{task.statut}</strong></p>
      </div>
    </Link>
  )
}

export default TaskCard