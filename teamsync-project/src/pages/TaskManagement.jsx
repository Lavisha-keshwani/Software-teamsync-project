import React, { useState, useEffect } from 'react';
import { 
  Plus, Search, Bell, User, Calendar, ChevronDown, Clock, 
  Users, Tag, MoreHorizontal, Filter, CheckCircle, Circle,
  AlertCircle, TrendingUp, BarChart3, PieChart, Edit, Trash2,
  UserPlus, Send, X
} from 'lucide-react';

const TaskManagement = () => {
  const [activeView, setActiveView] = useState('My Tasks');
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState('All');

  const [tasks, setTasks] = useState({
    working: [
      {
        id: 1,
        title: "Fix login bug",
        description: "Resolve the JWT token refresh issue affecting user sessions",
        tags: ["Backend", "Urgent"],
        dueDate: "2025-08-12",
        assignees: [{ name: "You", avatar: "👤", id: 1 }],
        priority: "high",
        progress: 60
      },
      {
        id: 2,
        title: "Design project logo",
        description: "Create logo for TeamSync marketing site with brand guidelines",
        tags: ["Design"],
        dueDate: "2025-08-15",
        assignees: [{ name: "UI Team", avatar: "🎨", id: 2 }],
        priority: "medium",
        progress: 30
      }
    ],
    inprogress: [
      {
        id: 3,
        title: "Build task assignment API",
        description: "REST endpoint for task assignment & update functionality",
        tags: ["API", "TeamSync"],
        dueDate: "2025-08-18",
        assignees: [{ name: "Backend Team", avatar: "⚙", id: 3 }],
        priority: "high",
        progress: 75
      }
    ],
    completed: [
      {
        id: 4,
        title: "Setup PostgreSQL schema",
        description: "All tables for users, tasks, logs created and optimized",
        tags: ["Database"],
        completedOn: "2025-08-05",
        assignees: [{ name: "DBA", avatar: "🗄", id: 4 }],
        priority: "high",
        progress: 100
      }
    ]
  });

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    tags: [],
    assignees: [],
    category: 'working'
  });

  const [calendarTasks, setCalendarTasks] = useState([]);

  const menuItems = [
    { name: 'Dashboard', icon: BarChart3 },
    { name: 'My Tasks', icon: CheckCircle },
    { name: 'Team Tasks', icon: Users },
    { name: 'Create Task', icon: Plus },
    { name: 'Deadlines', icon: Clock },
    { name: 'Reports', icon: TrendingUp }
  ];

  const priorityColors = {
    high: 'bg-red-100 text-red-800 border-red-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-green-100 text-green-800 border-green-200'
  };

  const tagColors = [
    'bg-blue-100 text-blue-800',
    'bg-purple-100 text-purple-800',
    'bg-pink-100 text-pink-800',
    'bg-indigo-100 text-indigo-800'
  ];

  // Calendar functionality
  const generateCalendar = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const calendar = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      calendar.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return calendar;
  };

  const handleCreateTask = () => {
    if (!newTask.title.trim()) return;
    
    const task = {
      id: Date.now(),
      ...newTask,
      assignees: [{ name: "You", avatar: "👤", id: 1 }],
      progress: 0
    };

    setTasks(prev => ({
      ...prev,
      [newTask.category]: [...prev[newTask.category], task]
    }));

    setNewTask({
      title: '',
      description: '',
      dueDate: '',
      priority: 'medium',
      tags: [],
      assignees: [],
      category: 'working'
    });
    setShowCreateTask(false);
  };

  const moveTask = (taskId, fromColumn, toColumn) => {
    const task = tasks[fromColumn].find(t => t.id === taskId);
    if (!task) return;

    const updatedTask = { ...task };
    if (toColumn === 'completed') {
      updatedTask.progress = 100;
      updatedTask.completedOn = new Date().toISOString().split('T')[0];
    }

    setTasks(prev => ({
      ...prev,
      [fromColumn]: prev[fromColumn].filter(t => t.id !== taskId),
      [toColumn]: [...prev[toColumn], updatedTask]
    }));
  };

  const TaskCard = ({ task, column }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-800 text-sm">{task.title}</h3>
        <div className="flex space-x-1">
          <button className="text-gray-400 hover:text-gray-600">
            <Edit size={14} />
          </button>
          <button className="text-gray-400 hover:text-red-600">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      
      <p className="text-gray-600 text-xs mb-3 line-clamp-2">{task.description}</p>
      
      <div className="flex flex-wrap gap-1 mb-3">
        {task.tags.map((tag, index) => (
          <span 
            key={tag}
            className={`px-2 py-1 rounded text-xs font-medium ${tagColors[index % tagColors.length]}`}
          >
            {tag}
          </span>
        ))}
      </div>

      {task.progress < 100 && (
        <div className="mb-3">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-gray-500">Progress</span>
            <span className="text-xs text-gray-500">{task.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${task.progress}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-500">
            {task.completedOn ? `Completed: ${task.completedOn}` : `Due: ${task.dueDate}`}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
          {task.assignees.map((assignee, index) => (
            <span key={index} className="text-xs bg-gray-100 rounded-full w-6 h-6 flex items-center justify-center">
              {assignee.avatar}
            </span>
          ))}
        </div>
      </div>

      {column !== 'completed' && (
        <div className="mt-3 flex space-x-2">
          {column !== 'inprogress' && (
            <button 
              onClick={() => moveTask(task.id, column, 'inprogress')}
              className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100"
            >
              Move to Progress
            </button>
          )}
          <button 
            onClick={() => moveTask(task.id, column, 'completed')}
            className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded hover:bg-green-100"
          >
            Mark Complete
          </button>
        </div>
      )}
    </div>
  );

  const TaskColumn = ({ title, tasks, columnKey }) => (
    <div className="bg-gray-50 rounded-lg p-4 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-gray-800 flex items-center">
          {title} 
          <span className="ml-2 bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
            {tasks.length}
          </span>
        </h2>
        <button className="text-gray-400 hover:text-gray-600">
          <Plus size={16} />
        </button>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} column={columnKey} />
        ))}
      </div>
    </div>
  );

  const ProgressDonut = () => {
    const totalTasks = Object.values(tasks).flat().length;
    const completedTasks = tasks.completed.length;
    const inProgressTasks = tasks.inprogress.length;
    const workingTasks = tasks.working.length;

    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-800 mb-4">Task Overview</h3>
        <div className="flex items-center justify-center mb-4">
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-gray-200"
                stroke="currentColor"
                strokeWidth="3"
                fill="transparent"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-green-500"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray={`${(completedTasks / totalTasks) * 100}, 100`}
                fill="transparent"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-semibold text-gray-800">
                {totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)}%
              </span>
            </div>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Completed</span>
            <span className="font-medium text-green-600">{completedTasks}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">In Progress</span>
            <span className="font-medium text-blue-600">{inProgressTasks}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Working</span>
            <span className="font-medium text-orange-600">{workingTasks}</span>
          </div>
        </div>
      </div>
    );
  };

  const CalendarComponent = () => {
    const calendar = generateCalendar();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">
            {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
          </h3>
          <button
            onClick={() => setShowCalendar(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map(day => (
            <div key={day} className="text-xs font-medium text-gray-500 text-center py-2">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {calendar.map((date, index) => {
            const isCurrentMonth = date.getMonth() === selectedDate.getMonth();
            const isToday = date.toDateString() === new Date().toDateString();
            const hasTasks = Object.values(tasks).flat().some(task => 
              task.dueDate === date.toISOString().split('T')[0]
            );
            
            return (
              <button
                key={index}
                className={`
                  p-2 text-xs rounded hover:bg-gray-100 relative
                  ${isCurrentMonth ? 'text-gray-800' : 'text-gray-400'}
                  ${isToday ? 'bg-blue-100 text-blue-800 font-semibold' : ''}
                `}
              >
                {date.getDate()}
                {hasTasks && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TS</span>
            </div>
            <h1 className="text-xl font-bold text-gray-800">TeamSync</h1>
          </div>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => setActiveView(item.name)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeView === item.name
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <item.icon size={18} />
                  <span className="font-medium">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Hello, John 👋</h1>
              <p className="text-gray-600">Manage your tasks, assign work, and track deadlines</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Bell size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <User size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          {activeView === 'My Tasks' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
              <div className="lg:col-span-1">
                <TaskColumn title="Working" tasks={tasks.working} columnKey="working" />
              </div>
              <div className="lg:col-span-1">
                <TaskColumn title="In Progress" tasks={tasks.inprogress} columnKey="inprogress" />
              </div>
              <div className="lg:col-span-1">
                <TaskColumn title="Completed" tasks={tasks.completed} columnKey="completed" />
              </div>
              <div className="lg:col-span-1 space-y-4">
                <ProgressDonut />
                {showCalendar ? <CalendarComponent /> : (
                  <button
                    onClick={() => setShowCalendar(true)}
                    className="w-full bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-left hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center space-x-3">
                      <Calendar size={20} className="text-blue-600" />
                      <div>
                        <h3 className="font-semibold text-gray-800">Calendar View</h3>
                        <p className="text-gray-600 text-sm">View task deadlines</p>
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </div>
          )}

          {activeView === 'Create Task' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Create New Task</h2>
                {/* Add your create task form here */}
                <form
                  onSubmit={e => {
                    e.preventDefault();
                    handleCreateTask();
                  }}
                >
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={e => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Task title..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {/* Add more fields as needed */}
                  <div className="flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowCreateTask(false)}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Create Task
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 p-4">
          <div className="flex justify-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Plus size={16} />
              <span>Create New Task</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              <Users size={16} />
              <span>Assign to Team</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              <BarChart3 size={16} />
              <span>View Team Progress</span>
            </button>
          </div>
        </footer>
      </div>

      {/* Create Task Modal */}
      {showCreateTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Create Task</h3>
            <input
              type="text"
              value={newTask.title}
              onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Task title..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowCreateTask(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTask}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManagement;