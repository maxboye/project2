// const Task = require('./models/Task'); (we'll use this one we have a DB set up

tasks = []

// READ: Get all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    // const tasks = await Task.find(); (also once the DB is set up)
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


const [tasks, setTasks] = useState([]);

useEffect(() => {
  const fetchTasks = async () => {
    // Axios handles the promise and the JSON conversion automatically
    const response = await axios.get('http://localhost:5000/api/tasks');
    setTasks(response.data); 
  };
  fetchTasks();
}, []);
