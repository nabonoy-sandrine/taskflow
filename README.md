
# TaskFlow  Gestionnaire de Tâches d'Équipe


## Installation des dépendances

npm install


## Lancement du serveur de développement

npm run dev

L'application est accessible à l'adresse : `http://localhost:5173`


## Etapes de réalisation

**Initialisation du projet**

Le projet a été initialisé avec Vite.js en utilisant le template React JavaScript.


npm create vite@latest taskflow -- --template react
cd taskflow
npm install


**Nettoyage du projet**

Les fichiers générés par défaut ont été supprimés : `App.css`, `index.css`, les logos et leurs imports dans `main.jsx` et `App.jsx`.

**Mise en place de l'architecture des dossiers**

Les dossiers suivants ont été créés dans `/src` :

mkdir src/components
mkdir src/pages
mkdir src/layouts
mkdir src/hooks


**Création du composant Dashboard.jsx**

Dans `src/pages/Dashboard.jsx`, un état local a été initialisé avec `useState` pour stocker la liste des tâches. Chaque tâche contient les champs `id`, `titre`, `description` et `statut`.

**Création du composant TaskCard.jsx**

Dans `src/components/TaskCard.jsx`, un composant a été créé pour recevoir une tâche via ses props et l'afficher de manière structurée.

**Rendu dynamique avec .map()**

Dans `Dashboard.jsx`, la méthode `.map()` a été utilisée pour transformer le tableau de tâches en composants `<TaskCard />`. La prop `key` est renseignée avec l'`id` unique de chaque tâche et non avec l'index du tableau.

**Création du composant TaskForm.jsx**

Dans `src/components/TaskForm.jsx`, un formulaire a été créé avec trois champs contrôlés : un champ texte pour le titre, un champ texte pour la description, et un `<select>` pour le statut. Chaque champ est lié à son propre état React via `useState` et mis à jour via `onChange`.

**Remontée d'état (Lifting State Up)**

La fonction `handleAddTask` a été définie dans `Dashboard.jsx` et transmise au composant `TaskForm` via la prop `onAddTask`. Cette fonction ajoute la nouvelle tâche au tableau sans mutation directe, en utilisant le spread operator :


setTasks([...tasks, nouvelleTache]);


**Soumission du formulaire**

Dans `TaskForm.jsx`, l'événement `onSubmit` est intercepté. `e.preventDefault()` est appelé pour bloquer le comportement par défaut du navigateur. Un nouvel objet tâche est construit avec `Date.now()` comme identifiant unique, puis transmis à `onAddTask`.

**Persistance avec useEffect et localStorage**

L'initialisation du `useState` a été modifiée pour lire les données du localStorage au démarrage :

const [tasks, setTasks] = useState(() => {
  const data = localStorage.getItem("taskflow_data");
  return data ? JSON.parse(data) : [];
});


Un `useEffect` a été ajouté pour sauvegarder le tableau à chaque modification :


useEffect(() => {
  localStorage.setItem("taskflow_data", JSON.stringify(tasks));
}, [tasks]);


**Installation de react-router-dom**

npm install react-router-dom


**Configuration du routage dans App.jsx**

L'application a été enveloppée dans un `<BrowserRouter>`. Deux routes ont été déclarées :
- `/` vers `Dashboard.jsx`
- `/task/:id` vers `TaskDetail.jsx`

** Navigation avec Link dans TaskCard.jsx**

Le composant `<Link>` de `react-router-dom` a été utilisé à la place des balises `<a>` classiques pour rediriger vers la page de détail d'une tâche sans rechargement de page.

**Création de la page TaskDetail.jsx**

Dans `src/pages/TaskDetail.jsx`, le hook `useParams()` a été utilisé pour extraire l'identifiant depuis l'URL. La tâche correspondante est recherchée dans les données et toutes ses propriétés sont affichées.

**Hook personnalisé useLocalStorage.js (Bonus)**

La logique de persistance a été extraite dans un hook personnalisé `useLocalStorage.js` situé dans `src/hooks/`. Ce hook remplace l'usage direct du `useState` combiné au `useEffect` dans `Dashboard.jsx`.

## Auteur

**NABONOY SANDRINE KEMO**  
Etudiant en SECURITE ET CRYPTOGRAPGIE 