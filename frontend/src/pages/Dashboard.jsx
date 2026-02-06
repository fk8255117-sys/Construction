import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";
import { logout } from "../utils/auth";
import Reports from "./Reports";
import {
  isOnlyText,
  isPhone,
  isEmail,
  isPositiveNumber,
  isNotEmpty,
} from "../utils/validators";

export default function Dashboard() {
  const [page, setPage] = useState("projects");
  const today = new Date().toISOString().slice(0, 10);

  // ================= PROJECTS =================
  const [projects, setProjects] = useState([]);
  const [projectForm, setProjectForm] = useState({
    name: "",
    clientName: "",
    budget: "",
    status: "Planning",
  });

  const loadProjects = async () => {
    const res = await axios.get("/projects");
    setProjects(res.data);
  };

  const addProject = async () => {
    if (!isNotEmpty(projectForm.name)) return alert("Project name required");
    if (!isOnlyText(projectForm.clientName))
      return alert("Client name must contain only letters");
    if (!isPositiveNumber(projectForm.budget))
      return alert("Budget must be positive number");

    try {
      await axios.post("/projects", {
        ...projectForm,
        budget: Number(projectForm.budget),
      });
      setProjectForm({
        name: "",
        clientName: "",
        budget: "",
        status: "Planning",
      });
      loadProjects();
    } catch {
      alert("Duplicate project name not allowed");
    }
  };

  const deleteProject = async (id) => {
    await axios.delete("/projects/" + id);
    loadProjects();
  };

  // ================= CLIENTS =================
  const [clients, setClients] = useState([]);
  const [clientForm, setClientForm] = useState({
    name: "",
    contactNo: "",
    email: "",
    dateOfBirth: "",
    gender: "",
  });

  const loadClients = async () => {
    const res = await axios.get("/clients");
    setClients(res.data);
  };

  const addClient = async () => {
    if (!isOnlyText(clientForm.name))
      return alert("Name must contain only letters");
    if (!isPhone(clientForm.contactNo))
      return alert("Phone must be 10 digits");
    if (!isEmail(clientForm.email)) return alert("Invalid email format");
    if (!isNotEmpty(clientForm.dateOfBirth))
      return alert("Date of birth required");
    if (!isNotEmpty(clientForm.gender)) return alert("Select gender");

    try {
      await axios.post("/clients", clientForm);
      setClientForm({
        name: "",
        contactNo: "",
        email: "",
        dateOfBirth: "",
        gender: "",
      });
      loadClients();
    } catch {
      alert("Duplicate email or phone not allowed");
    }
  };

  const deleteClient = async (id) => {
    await axios.delete("/clients/" + id);
    loadClients();
  };

  // ================= WORKERS =================
  const [workers, setWorkers] = useState([]);
  const [workerForm, setWorkerForm] = useState({
    name: "",
    role: "",
    dailyWage: "",
  });

  const loadWorkers = async () => {
    const res = await axios.get("/workers");
    setWorkers(res.data);
  };

  const addWorker = async () => {
    if (!isOnlyText(workerForm.name))
      return alert("Worker name must contain only letters");
    if (!isNotEmpty(workerForm.role)) return alert("Role is required");
    if (!isPositiveNumber(workerForm.dailyWage))
      return alert("Daily wage must be positive number");

    await axios.post("/workers", {
      ...workerForm,
      dailyWage: Number(workerForm.dailyWage),
    });

    setWorkerForm({ name: "", role: "", dailyWage: "" });
    loadWorkers();
  };

  const deleteWorker = async (id) => {
    await axios.delete("/workers/" + id);
    loadWorkers();
  };

  // ================= MATERIALS =================
  const [materials, setMaterials] = useState([]);
  const [materialForm, setMaterialForm] = useState({
    name: "",
    quantity: "",
    unit: "",
    pricePerUnit: "",
  });

  const loadMaterials = async () => {
    const res = await axios.get("/materials");
    setMaterials(res.data);
  };

  const addMaterial = async () => {
    if (!isNotEmpty(materialForm.name))
      return alert("Material name required");
    if (!isPositiveNumber(materialForm.quantity))
      return alert("Quantity must be positive");
    if (!isNotEmpty(materialForm.unit)) return alert("Unit required");
    if (!isPositiveNumber(materialForm.pricePerUnit))
      return alert("Price must be positive");

    try {
      await axios.post("/materials", {
        ...materialForm,
        quantity: Number(materialForm.quantity),
        pricePerUnit: Number(materialForm.pricePerUnit),
      });
      setMaterialForm({
        name: "",
        quantity: "",
        unit: "",
        pricePerUnit: "",
      });
      loadMaterials();
    } catch {
      alert("Duplicate material name not allowed");
    }
  };

  const deleteMaterial = async (id) => {
    await axios.delete("/materials/" + id);
    loadMaterials();
  };

  // ================= EXPENSES =================
  const [expenses, setExpenses] = useState([]);
  const [expenseDate, setExpenseDate] = useState(today);
  const [expenseForm, setExpenseForm] = useState({
    title: "",
    amount: "",
    category: "",
  });

  const loadExpenses = async () => {
    const res = await axios.get("/expenses?date=" + expenseDate);
    setExpenses(res.data);
  };

  const addExpense = async () => {
    if (!isNotEmpty(expenseForm.title)) return alert("Title required");
    if (!isPositiveNumber(expenseForm.amount))
      return alert("Amount must be positive");
    if (!isNotEmpty(expenseForm.category)) return alert("Category required");

    await axios.post("/expenses", {
      ...expenseForm,
      amount: Number(expenseForm.amount),
      date: expenseDate,
    });

    setExpenseForm({ title: "", amount: "", category: "" });
    loadExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete("/expenses/" + id);
    loadExpenses();
  };

  // ================= LOAD =================
  useEffect(() => {
    if (page === "projects") loadProjects();
    if (page === "clients") loadClients();
    if (page === "workers") loadWorkers();
    if (page === "materials") loadMaterials();
    if (page === "expenses") loadExpenses();
  }, [page, expenseDate]);

  // ================= UI =================
  return (
    <div style={{ display: "flex" }}>
      <Sidebar setPage={setPage} />

      <div style={{ flex: 1, padding: 20 }}>
        <div style={{ textAlign: "right" }}>
          <button onClick={logout}>Logout</button>
        </div>

        <hr />

        {/* PROJECTS */}
        {page === "projects" && (
          <div>
            <h2>Projects</h2>
            <input
              placeholder="Project Name"
              value={projectForm.name}
              onChange={(e) =>
                setProjectForm({ ...projectForm, name: e.target.value })
              }
            />
            <br />
            <input
              placeholder="Client Name"
              value={projectForm.clientName}
              onChange={(e) =>
                setProjectForm({
                  ...projectForm,
                  clientName: e.target.value,
                })
              }
            />
            <br />
            <input
              type="number"
              placeholder="Budget"
              value={projectForm.budget}
              onChange={(e) =>
                setProjectForm({ ...projectForm, budget: e.target.value })
              }
            />
            <br />
            <button onClick={addProject}>Add Project</button>

            <hr />

            {projects.map((p) => (
              <div key={p._id}>
                {p.name} - ₹{p.budget}{" "}
                <button onClick={() => deleteProject(p._id)}>Delete</button>
              </div>
            ))}
          </div>
        )}

        {/* CLIENTS */}
        {page === "clients" && (
          <div>
            <h2>Client Registration</h2>
            <input
              placeholder="Name"
              value={clientForm.name}
              onChange={(e) =>
                setClientForm({ ...clientForm, name: e.target.value })
              }
            />
            <br />
            <input
              placeholder="Phone"
              value={clientForm.contactNo}
              onChange={(e) =>
                /^[0-9]{0,10}$/.test(e.target.value) &&
                setClientForm({
                  ...clientForm,
                  contactNo: e.target.value,
                })
              }
            />
            <br />
            <input
              placeholder="Email"
              value={clientForm.email}
              onChange={(e) =>
                setClientForm({ ...clientForm, email: e.target.value })
              }
            />
            <br />
            <input
              type="date"
              value={clientForm.dateOfBirth}
              onChange={(e) =>
                setClientForm({
                  ...clientForm,
                  dateOfBirth: e.target.value,
                })
              }
            />
            <br />
            <select
              value={clientForm.gender}
              onChange={(e) =>
                setClientForm({ ...clientForm, gender: e.target.value })
              }
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <br />
            <br />
            <button onClick={addClient}>Register Client</button>

            <hr />

            {clients.map((c) => (
              <div key={c._id}>
                {c.name} - {c.contactNo}{" "}
                <button onClick={() => deleteClient(c._id)}>Delete</button>
              </div>
            ))}
          </div>
        )}

        {/* WORKERS */}
        {page === "workers" && (
          <div>
            <h2>Workers</h2>
            <input
              placeholder="Name"
              value={workerForm.name}
              onChange={(e) =>
                setWorkerForm({ ...workerForm, name: e.target.value })
              }
            />
            <br />
            <input
              placeholder="Role"
              value={workerForm.role}
              onChange={(e) =>
                setWorkerForm({ ...workerForm, role: e.target.value })
              }
            />
            <br />
            <input
              type="number"
              placeholder="Daily Wage"
              value={workerForm.dailyWage}
              onChange={(e) =>
                setWorkerForm({
                  ...workerForm,
                  dailyWage: e.target.value,
                })
              }
            />
            <br />
            <button onClick={addWorker}>Add Worker</button>

            <hr />

            {workers.map((w) => (
              <div key={w._id}>
                {w.name} - ₹{w.dailyWage}{" "}
                <button onClick={() => deleteWorker(w._id)}>Delete</button>
              </div>
            ))}
          </div>
        )}

        {/* MATERIALS */}
        {page === "materials" && (
          <div>
            <h2>Materials</h2>
            <input
              placeholder="Name"
              value={materialForm.name}
              onChange={(e) =>
                setMaterialForm({ ...materialForm, name: e.target.value })
              }
            />
            <br />
            <input
              type="number"
              placeholder="Quantity"
              value={materialForm.quantity}
              onChange={(e) =>
                setMaterialForm({
                  ...materialForm,
                  quantity: e.target.value,
                })
              }
            />
            <br />
            <input
              placeholder="Unit"
              value={materialForm.unit}
              onChange={(e) =>
                setMaterialForm({ ...materialForm, unit: e.target.value })
              }
            />
            <br />
            <input
              type="number"
              placeholder="Price"
              value={materialForm.pricePerUnit}
              onChange={(e) =>
                setMaterialForm({
                  ...materialForm,
                  pricePerUnit: e.target.value,
                })
              }
            />
            <br />
            <button onClick={addMaterial}>Add Material</button>

            <hr />

            {materials.map((m) => (
              <div key={m._id}>
                {m.name} - {m.quantity} {m.unit}{" "}
                <button onClick={() => deleteMaterial(m._id)}>Delete</button>
              </div>
            ))}
          </div>
        )}

        {/* EXPENSES */}
        {page === "expenses" && (
          <div>
            <h2>Expenses</h2>
            <input
              type="date"
              value={expenseDate}
              onChange={(e) => setExpenseDate(e.target.value)}
            />
            <br />
            <input
              placeholder="Title"
              value={expenseForm.title}
              onChange={(e) =>
                setExpenseForm({ ...expenseForm, title: e.target.value })
              }
            />
            <br />
            <input
              type="number"
              placeholder="Amount"
              value={expenseForm.amount}
              onChange={(e) =>
                setExpenseForm({ ...expenseForm, amount: e.target.value })
              }
            />
            <br />
            <input
              placeholder="Category"
              value={expenseForm.category}
              onChange={(e) =>
                setExpenseForm({
                  ...expenseForm,
                  category: e.target.value,
                })
              }
            />
            <br />
            <button onClick={addExpense}>Add Expense</button>

            <hr />

            {expenses.map((e) => (
              <div key={e._id}>
                {e.title} - ₹{e.amount}{" "}
                <button onClick={() => deleteExpense(e._id)}>Delete</button>
              </div>
            ))}
          </div>
        )}

        {page === "reports" && <Reports />}
      </div>
    </div>
  );
}
