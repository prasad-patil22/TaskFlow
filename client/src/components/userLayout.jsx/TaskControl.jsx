import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Plus, Trash2, Clock, CheckCircle2, Circle, AlertCircle, Calendar, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TaskControl = () => {
  const token = localStorage.getItem("token");

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  
  const [deleteModal, setDeleteModal] = useState({ show: false, taskId: null });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    stage: "Todo",
  });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("https://taskflow-0udh.onrender.com/api/tasks", {
        headers: { Authorization: token },
      });
      setTasks(res.data.tasks);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const createTask = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error("Task title is required");
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post("https://taskflow-0udh.onrender.com/api/tasks/create", formData, {
        headers: { Authorization: token },
      });

      setFormData({ title: "", description: "", stage: "Todo" });
      setShowAddModal(false);
      toast.success("Task created successfully");
      fetchTasks();
    } catch (error) {
      toast.error("Failed to create task");
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateTaskStage = async (id, stage) => {
    try {
      // Optimistic update
      setTasks(tasks.map(t => t._id === id ? { ...t, stage } : t));
      
      await axios.put(
        `https://taskflow-0udh.onrender.com/api/tasks/${id}`,
        { stage },
        { headers: { Authorization: token } }
      );
      toast.success("Task updated");
    } catch (error) {
      toast.error("Failed to update task");
      fetchTasks(); // Revert on failure
    }
  };

  const confirmDelete = async () => {
    if (!deleteModal.taskId) return;
    
    try {
      await axios.delete(`https://taskflow-0udh.onrender.com/api/tasks/${deleteModal.taskId}`, {
        headers: { Authorization: token },
      });
      
      toast.success("Task deleted");
      setDeleteModal({ show: false, taskId: null });
      fetchTasks();
    } catch (error) {
      toast.error("Failed to delete task");
    }
  };

  const columns = [
    { id: "Todo", title: "Todo", icon: <Circle className="text-slate-400" size={18} /> },
    { id: "In Progress", title: "In Progress", icon: <Clock className="text-blue-500" size={18} /> },
    { id: "Done", title: "Done", icon: <CheckCircle2 className="text-emerald-500" size={18} /> }
  ];

  const formatDate = (dateString) => {
    if (!dateString) return "Just now";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-900">
        <Loader2 className="w-10 h-10 animate-spin text-teal-500 mb-4" />
        <p className="text-slate-500 dark:text-slate-400 font-medium">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Task Board
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Manage your projects and track progress
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-teal-500/20"
          >
            <Plus size={18} />
            New Task
          </button>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.stage === col.id);
            
            return (
              <div key={col.id} className="flex flex-col gap-4">
                {/* Column Header */}
                <div className="flex items-center justify-between bg-slate-100/50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                    {col.icon}
                    {col.title}
                  </div>
                  <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold px-2.5 py-1 rounded-full">
                    {colTasks.length}
                  </span>
                </div>

                {/* Task List */}
                <div className="flex flex-col gap-3 min-h-[150px]">
                  <AnimatePresence>
                    {colTasks.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl bg-white/50 dark:bg-slate-800/30"
                      >
                        <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full mb-3 text-slate-400">
                          <AlertCircle size={24} />
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">No tasks here</p>
                      </motion.div>
                    ) : (
                      colTasks.map((task) => (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          key={task._id}
                          className="group bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700 transition-all duration-200 relative overflow-hidden"
                        >
                          {/* Card Content */}
                          <div className="mb-3">
                            <h3 className="font-semibold text-slate-900 dark:text-white text-base leading-snug pr-8">
                              {task.title}
                            </h3>
                            {task.description && (
                              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">
                                {task.description}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-700/50">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                              <Calendar size={14} />
                              {formatDate(task.createdAt || task.updatedAt)}
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <select
                                value={task.stage}
                                onChange={(e) => updateTaskStage(task._id, e.target.value)}
                                className="text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-none rounded-lg py-1.5 pl-2 pr-6 cursor-pointer focus:ring-0"
                              >
                                <option value="Todo">Todo</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Done">Done</option>
                              </select>

                              <button
                                onClick={() => setDeleteModal({ show: true, taskId: task._id })}
                                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                                title="Delete task"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                          
                          {/* Accent line based on column */}
                          <div className={`absolute top-0 left-0 w-1 h-full ${
                            col.id === 'Todo' ? 'bg-slate-300 dark:bg-slate-600' :
                            col.id === 'In Progress' ? 'bg-blue-500' : 'bg-emerald-500'
                          }`} />
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Create New Task</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={createTask} className="p-6">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Task Title</label>
                    <input
                      type="text"
                      name="title"
                      placeholder="E.g. Redesign landing page"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description (Optional)</label>
                    <textarea
                      name="description"
                      placeholder="Add details about this task..."
                      value={formData.description}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white transition-colors resize-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Initial Stage</label>
                    <select
                      name="stage"
                      value={formData.stage}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white transition-colors"
                    >
                      <option value="Todo">Todo</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Done">Done</option>
                    </select>
                  </div>
                </div>
                
                <div className="mt-8 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-5 py-2.5 rounded-xl font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                    {isSubmitting ? "Creating..." : "Create Task"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModal.show && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden text-center p-6"
            >
              <div className="w-16 h-16 bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={32} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Delete Task?</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                Are you sure you want to delete this task? This action cannot be undone.
              </p>
              
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setDeleteModal({ show: false, taskId: null })}
                  className="flex-1 px-5 py-2.5 rounded-xl font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-5 py-2.5 rounded-xl font-medium text-white bg-red-600 hover:bg-red-700 transition-colors shadow-sm shadow-red-500/20"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TaskControl;
