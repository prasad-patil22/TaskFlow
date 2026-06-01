import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Circle, Clock, LayoutList, Target, Loader2, Calendar } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const UserTasks = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchTasks();
  }, [userId]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        `https://taskflow-0udh.onrender.com/api/tasks/user/${userId}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );
      setTasks(res.data.tasks);
    } catch (error) {
      toast.error("Failed to fetch user tasks");
    } finally {
      setLoading(false);
    }
  };

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.stage === "Done").length;
  const inProgressTasks = tasks.filter((t) => t.stage === "In Progress").length;
  const todoTasks = tasks.filter((t) => t.stage === "Todo").length;
  
  const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const formatDate = (dateString) => {
    if (!dateString) return "No date";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-900">
        <Loader2 className="w-10 h-10 animate-spin text-rose-500 mb-4" />
        <p className="text-slate-500 dark:text-slate-400 font-medium">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header & Back Button */}
        <div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={16} />
            Back to Users
          </button>
          
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            User Progress Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Detailed view of user's assigned tasks and overall completion rate
          </p>
        </div>

        {/* Progress Section */}
        <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Target className="text-rose-500" size={20} />
                  Overall Progress
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Completion rate based on finished tasks
                </p>
              </div>
              <span className="text-4xl font-black text-rose-600 dark:text-rose-400">
                {progress}%
              </span>
            </div>
            
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-4 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="bg-gradient-to-r from-rose-500 to-orange-500 h-full rounded-full relative"
              >
                <div className="absolute inset-0 bg-white/20 w-full h-full" style={{ backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,.15) 50%, rgba(255,255,255,.15) 75%, transparent 75%, transparent)', backgroundSize: '1rem 1rem' }} />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { label: "Total Tasks", value: totalTasks, icon: <LayoutList size={24} />, color: "text-indigo-500", bg: "bg-indigo-50 dark:bg-indigo-500/10" },
            { label: "Completed", value: doneTasks, icon: <CheckCircle2 size={24} />, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
            { label: "In Progress", value: inProgressTasks, icon: <Clock size={24} />, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-500/10" },
            { label: "To Do", value: todoTasks, icon: <Circle size={24} />, color: "text-slate-500", bg: "bg-slate-50 dark:bg-slate-500/10" },
          ].map((stat, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.1 }}
              key={stat.label}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col items-center sm:items-start text-center sm:text-left"
            >
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} mb-4`}>
                {stat.icon}
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Task List */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Detailed Task List
          </h2>
          
          {tasks.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
              <LayoutList size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
              <h3 className="text-lg font-medium text-slate-900 dark:text-white">No tasks assigned</h3>
              <p className="text-slate-500 dark:text-slate-400">This user currently has no tasks.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map((task, index) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  key={task._id}
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700 transition-all duration-200 relative overflow-hidden"
                >
                  {/* Status Indicator Line */}
                  <div className={`absolute top-0 left-0 w-1.5 h-full ${
                    task.stage === 'Done' ? 'bg-emerald-500' :
                    task.stage === 'In Progress' ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'
                  }`} />
                  
                  <div className="mb-4">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight mb-2">
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3">
                        {task.description}
                      </p>
                    )}
                  </div>
                  
                  <div className="pt-4 mt-auto border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                      <Calendar size={14} />
                      {formatDate(task.createdAt || task.updatedAt)}
                    </div>
                    
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                      task.stage === 'Done' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                      task.stage === 'In Progress' ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {task.stage}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserTasks;