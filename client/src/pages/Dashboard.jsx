import { useState, useEffect } from 'react'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'

function Dashboard() {

  const [tasks, setTasks] = useState([])

  //  Charger les tâches depuis l'API au démarrage
  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.log('Erreur chargement tâches :', err))
  }, [])

  //  Ajouter une tâche via l'API
  async function handleAddTask(nouvelleTache) {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nouvelleTache)
      })

      // On ajoute dans React UNIQUEMENT si le serveur répond 201
      if (response.status === 201) {
        const taskCreee = await response.json()
        setTasks([...tasks, taskCreee])
      }
    } catch (err) {
      console.log('Erreur ajout tâche :', err)
    }
  }

  return (
    <div>
      <h1>TaskFlow Tableau de bord</h1>
      <TaskForm onAddTask={handleAddTask} />
      <div>
        {tasks.map(task => (
          <TaskCard key={task._id} task={task} />
        ))}
      </div>
    </div>
  )
}

export default Dashboard