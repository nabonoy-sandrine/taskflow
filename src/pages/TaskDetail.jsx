import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'

function TaskDetail() {

  const { id } = useParams()

  // Récupérer les tâches depuis localStorage
  const donneesSauvegardees = localStorage.getItem("taskflow_data")
  const tasks = donneesSauvegardees ? JSON.parse(donneesSauvegardees) : []

  // Trouver la tâche correspondante
  const task = tasks.find(t => t.id === Number(id))

  if (!task) {
    return (
      <div>
        <p>Tâche introuvable !</p>
        <Link to="/">Retour au tableau de bord</Link>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>{task.titre}</h1>
      <p><strong>Description :</strong> {task.description}</p>
      <p><strong>Statut :</strong> {task.statut}</p>
      <p><strong>ID :</strong> {task.id}</p>
      <br />
      <Link to="/">⬅ Retour au tableau de bord</Link>
    </div>
  )
}

export default TaskDetail