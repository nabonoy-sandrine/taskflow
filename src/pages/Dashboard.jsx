import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import useLocalStorage from '../hooks/useLocalStorage'

function Dashboard() {

  // On remplace useState + useEffect par notre hook personnalisé !
  const [tasks, setTasks] = useLocalStorage("taskflow_data", [
    {
      id: 1,
      titre: "Conception de l'ontologie",
      description: "Rédiger les axiomes de base du domaine.",
      statut: "A faire"
    },
    {
      id: 2,
      titre: "Développement de l'API",
      description: "Créer les endpoints REST du projet.",
      statut: "En cours"
    },
    {
      id: 3,
      titre: "Tests unitaires",
      description: "Écrire les tests pour chaque module.",
      statut: "Termine"
    }
  ])

  // Fonction pour ajouter une tâche
  function handleAddTask(nouvelleTache) {
    setTasks([...tasks, nouvelleTache])
  }

  return (
    <div>
      <h1>TaskFlow Tableau de bord</h1>

      {/* Formulaire d'ajout */}
      <TaskForm onAddTask={handleAddTask} />

      {/* Liste des tâches */}
      <div>
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}

export default Dashboard