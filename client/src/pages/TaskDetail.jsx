import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

function TaskDetail() {

  const { id } = useParams()
  const [task, setTask] = useState(null)

  // Charger la tâche depuis l'API
  useEffect(() => {
    fetch(`http://127.0.0.1:5000/api/tasks/${id}`)
      .then(res => res.json())
      .then(data => setTask(data))
      .catch(err => console.log('Erreur :', err))
  }, [id])

  if (!task) {
    return (
      <div>
        <p>Chargement...</p>
        <Link to="/">Retour au tableau de bord</Link>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>{task.title}</h1>
      <p><strong>Description :</strong> {task.description}</p>
      <p><strong>Statut :</strong> {task.status}</p>
      <p><strong>ID :</strong> {task._id}</p>
      <br />
      <Link to="/">⬅ Retour au tableau de bord</Link>
    </div>
  )
}

export default TaskDetail