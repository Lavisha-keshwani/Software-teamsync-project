console.log("Dashboard loaded");
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  BarChart3, 
  Heart,
  UserPlus,
  Plus,
  Flag,
  GraduationCap,
  Bell,
  Activity,
  Target,
  Zap,
  LogOut,
  Settings,
  ArrowUp,
  ArrowDown,
  AlertCircle
} from 'lucide-react';

// ...existing code...

// Chart component for performance metrics
const MiniChart = ({ data, color = "#8B5CF6" }) => {
  const max = Math.max(...data);
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - (value / max) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg className="w-full h-12" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        className="drop-shadow-sm"
      />
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{stopColor: color, stopOpacity: 0.3}} />
          <stop offset="100%" style={{stopColor: color, stopOpacity: 0.1}} />
        </linearGradient>
      </defs>
      <polygon
        points={`0,100 ${points} 100,100`}
        fill="url(#gradient)"
      />
    </svg>
  );
};

// Progress bar component
const ProgressBar = ({ progress, color = "#8B5CF6", height = "h-2" }) => (
  <div className={`w-full bg-gray-200 rounded-full ${height}`}>
    <div
      className={`${height} rounded-full transition-all duration-300 ease-out`}
      style={{ width: `${progress}%`, backgroundColor: color }}
    ></div>
  </div>
);

// Metric card component
const MetricCard = ({ title, value, change, trend, icon: Icon, color }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-lg`} style={{ backgroundColor: `${color}15` }}>
        <Icon className="h-6 w-6" style={{ color }} />
      </div>
      {trend && (
        <div className={`flex items-center text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? <ArrowUp className="h-4 w-4 mr-1" /> : <ArrowDown className="h-4 w-4 mr-1" />}
          {change}%
        </div>
      )}
    </div>
    <div className="space-y-1">
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
      <p className="text-sm text-gray-600">{title}</p>
    </div>
  </div>
);

// Project card component
const ProjectCard = ({ project }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-4">
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 mb-1">{project.name}</h3>
        <div className="flex items-center gap-2 mb-2">
          <span className={`px-2 py-1 text-xs rounded-full font-medium ${
            project.priority === 'High' ? 'bg-red-100 text-red-700' :
            project.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
            'bg-green-100 text-green-700'
          }`}>
            {project.priority}
          </span>
          <span className={`px-2 py-1 text-xs rounded-full font-medium ${
            project.status === 'On Track' ? 'bg-green-100 text-green-700' :
            project.status === 'Delayed' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {project.status}
          </span>
        </div>
      </div>
      <div className="text-right">
        <div className="text-2xl font-bold text-gray-900">{project.progress}%</div>
        <div className="text-sm text-gray-500">{project.completedTasks}/{project.totalTasks} tasks</div>
      </div>
    </div>
    <ProgressBar progress={project.progress} color={project.color} height="h-3" />
    <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
      <span>{project.assignees.length} assignees</span>
      <span>Due {new Date(project.deadline).toLocaleDateString()}</span>
    </div>
  </div>
);

// Employee stress card component
const EmployeeStressCard = ({ employee }) => {
  const getRiskColor = (risk) => {
    switch (risk) {
      case 'High': return 'text-red-600 bg-red-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="flex items-center p-4 bg-white rounded-lg border border-gray-100 hover:shadow-sm transition-shadow">
      <div className="flex-shrink-0">
        <div className="h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
          <span className="text-sm font-medium text-purple-700">{employee.avatar}</span>
        </div>
      </div>
      <div className="ml-4 flex-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900">{employee.name}</p>
            <p className="text-xs text-gray-500">{employee.role}</p>
          </div>
          <div className="text-right">
            <div className={`px-2 py-1 text-xs rounded-full font-medium ${getRiskColor(employee.burnoutRisk)}`}>
              {employee.burnoutRisk} Risk
            </div>
          </div>
        </div>
        <div className="mt-2">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Stress Level</span>
            <span>{employee.stressLevel}/10</span>
          </div>
          <ProgressBar 
            progress={(employee.stressLevel / 10) * 100} 
            color={employee.stressLevel > 7 ? "#EF4444" : employee.stressLevel > 5 ? "#F59E0B" : "#10B981"}
            height="h-1"
          />
        </div>
      </div>
    </div>
  );
};

// ...existing code...
// Fallback icon for activity feed if MessageIcon is not imported
const MessageIcon = (props) => <AlertCircle {...props} />;

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    teamMetrics: {
      totalEmployees: 147,
      activeUsers: 89,
      averageTaskCompletion: 78.5,
      currentWorkload: {
        percentage: 82,
        color: "#F59E0B"
      }
    },
    ongoingProjects: [],
    workloadMonitoring: {
      teamStressLevel: { average: 6 },
      employees: []
    },
    onboardingProgress: {
      newEmployees: []
    },
    activityFeed: []
  });

  // Populate mock data on mount
  useEffect(() => {
    setDashboardData({
      teamMetrics: {
        totalEmployees: 147,
        activeUsers: 89,
        averageTaskCompletion: 78.5,
        currentWorkload: {
          percentage: 82,
          color: "#F59E0B"
        }
      },
      ongoingProjects: [
        {
          id: 1,
          name: "Website Redesign",
          priority: "High",
          status: "On Track",
          progress: 72,
          completedTasks: 18,
          totalTasks: 25,
          assignees: ["A", "B", "C"],
          deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          color: "#8B5CF6"
        },
        {
          id: 2,
          name: "Mobile App Launch",
          priority: "Medium",
          status: "Delayed",
          progress: 54,
          completedTasks: 13,
          totalTasks: 24,
          assignees: ["D", "E"],
          deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          color: "#3B82F6"
        },
        {
          id: 3,
          name: "Cloud Migration",
          priority: "Low",
          status: "On Track",
          progress: 38,
          completedTasks: 5,
          totalTasks: 13,
          assignees: ["F", "G", "H", "I"],
          deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
          color: "#10B981"
        }
      ],
      workloadMonitoring: {
        teamStressLevel: { average: 6 },
        employees: [
          {
            id: 1,
            name: "Alice Johnson",
            role: "Frontend Developer",
            avatar: "A",
            stressLevel: 8,
            burnoutRisk: "High"
          },
          {
            id: 2,
            name: "Bob Smith",
            role: "Backend Developer",
            avatar: "B",
            stressLevel: 5,
            burnoutRisk: "Medium"
          },
          {
            id: 3,
            name: "Carol Lee",
            role: "UI/UX Designer",
            avatar: "C",
            stressLevel: 3,
            burnoutRisk: "Low"
          }
        ]
      },
      onboardingProgress: {
        newEmployees: [
          {
            id: 1,
            name: "David Kim",
            role: "QA Engineer",
            avatar: "D",
            status: "On Track",
            completionRate: 90,
            currentModule: "Testing Suite Setup"
          },
          {
            id: 2,
            name: "Emma Watson",
            role: "Product Manager",
            avatar: "E",
            status: "Needs Support",
            completionRate: 60,
            currentModule: "Product Roadmap"
          },
          {
            id: 3,
            name: "Frank Lee",
            role: "DevOps Engineer",
            avatar: "F",
            status: "On Track",
            completionRate: 75,
            currentModule: "CI/CD Pipeline"
          }
        ]
      },
      activityFeed: [
        {
          id: 1,
          user: "Alice Johnson",
          action: "completed a task",
          description: "Finished the homepage redesign.",
          timestamp: "2 min ago",
          color: "#8B5CF6",
          icon: CheckCircle,
          project: "Website Redesign"
        },
        {
          id: 2,
          user: "Bob Smith",
          action: "commented on a project",
          description: "Left feedback on API integration.",
          timestamp: "10 min ago",
          color: "#3B82F6",
          icon: MessageIcon,
          project: "Mobile App Launch"
        },
        {
          id: 3,
          user: "Carol Lee",
          action: "joined the team",
          description: "Started onboarding process.",
          timestamp: "1 hour ago",
          color: "#10B981",
          icon: UserPlus,
          project: null
        }
      ]
    });
  }, []);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const weeklyData = [12, 19, 15, 22, 18, 8, 6];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with user info and logout */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Zap className="h-8 w-8 text-purple-600 mr-3" />
              <h1 className="text-xl font-bold text-gray-900">TeamSync Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                {currentTime.toLocaleTimeString()}
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-500 relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
              </button>
              {/* User Menu */}
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-purple-700">
                      {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {user?.firstName || 'User'}
                  </span>
                </button>
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                  <div className="p-3 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">{user?.email}</p>
                  </div>
                  <div className="py-1">
                    <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                      <Settings className="h-4 w-4 mr-3" />
                      Settings
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                    >
                      <LogOut className="h-4 w-4 mr-3" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Welcome Message */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.firstName || 'User'}! 👋
          </h2>
          <p className="text-gray-600">Here's what's happening with your team today.</p>
        </div>
        
        {/* Full dashboard UI */}
        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Employees"
            value={dashboardData.teamMetrics.totalEmployees}
            change={8}
            trend="up"
            icon={Users}
            color="#8B5CF6"
          />
          <MetricCard
            title="Active Users"
            value={dashboardData.teamMetrics.activeUsers}
            change={12}
            trend="up"
            icon={Activity}
            color="#10B981"
          />
          <MetricCard
            title="Avg. Task Completion"
            value={`${dashboardData.teamMetrics.averageTaskCompletion}%`}
            change={5}
            trend="up"
            icon={Target}
            color="#3B82F6"
          />
          <MetricCard
            title="Current Workload"
            value={`${dashboardData.teamMetrics.currentWorkload.percentage}%`}
            change={3}
            trend="down"
            icon={TrendingUp}
            color={dashboardData.teamMetrics.currentWorkload.color}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Ongoing Projects */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Flag className="h-5 w-5 mr-2 text-purple-600" />
                  Ongoing Projects
                </h2>
              </div>
              <div className="p-6 space-y-4">
                {dashboardData.ongoingProjects.map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-3">
                <button className="w-full flex items-center p-3 text-left rounded-lg hover:bg-blue-50 transition-colors group">
                  <div className="p-2 bg-blue-100 rounded-lg mr-3 group-hover:bg-blue-200 transition-colors">
                    <UserPlus className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">Assign Task</div>
                    <div className="text-xs text-gray-500">Assign new tasks to team members</div>
                  </div>
                </button>
                <button className="w-full flex items-center p-3 text-left rounded-lg hover:bg-green-50 transition-colors group">
                  <div className="p-2 bg-green-100 rounded-lg mr-3 group-hover:bg-green-200 transition-colors">
                    <BarChart3 className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">View Reports</div>
                    <div className="text-xs text-gray-500">Access detailed analytics</div>
                  </div>
                </button>
                <button className="w-full flex items-center p-3 text-left rounded-lg hover:bg-yellow-50 transition-colors group">
                  <div className="p-2 bg-yellow-100 rounded-lg mr-3 group-hover:bg-yellow-200 transition-colors">
                    <Heart className="h-4 w-4 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">Check Sentiment</div>
                    <div className="text-xs text-gray-500">Review team wellness logs</div>
                  </div>
                </button>
                <button className="w-full flex items-center p-3 text-left rounded-lg hover:bg-purple-50 transition-colors group">
                  <div className="p-2 bg-purple-100 rounded-lg mr-3 group-hover:bg-purple-200 transition-colors">
                    <Plus className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">Add Employee</div>
                    <div className="text-xs text-gray-500">Onboard new team members</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Performance Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
                  Weekly Performance
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Tasks Completed</span>
                      <span className="font-medium text-green-600">+18% this week</span>
                    </div>
                    <MiniChart data={weeklyData} color="#10B981" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">142</div>
                      <div className="text-sm text-gray-500">This Week</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">89%</div>
                      <div className="text-sm text-gray-500">On Time</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Workload & Burnout Monitoring */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-yellow-600" />
                  Workload Monitoring
                </h2>
                <div className="flex items-center text-sm">
                  <div className="h-2 w-2 bg-yellow-500 rounded-full mr-2"></div>
                  <span className="text-gray-600">Avg Stress: {dashboardData.workloadMonitoring.teamStressLevel.average}/10</span>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {dashboardData.workloadMonitoring.employees.map(employee => (
                <EmployeeStressCard key={employee.id} employee={employee} />
              ))}
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">3 employees need attention</span>
                  <button className="text-purple-600 hover:text-purple-700 font-medium">View All</button>
                </div>
              </div>
            </div>
          </div>

          {/* Onboarding Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <GraduationCap className="h-5 w-5 mr-2 text-purple-600" />
                Onboarding Progress
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">8</div>
                  <div className="text-sm text-gray-500">New Hires</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">5</div>
                  <div className="text-sm text-gray-500">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">3</div>
                  <div className="text-sm text-gray-500">In Progress</div>
                </div>
              </div>
              <div className="space-y-4">
                {dashboardData.onboardingProgress.newEmployees.map(employee => (
                  <div key={employee.id} className="border border-gray-100 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                          <span className="text-xs font-medium text-purple-700">{employee.avatar}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                          <div className="text-xs text-gray-500">{employee.role}</div>
                        </div>
                      </div>
                      <div className={`px-2 py-1 text-xs rounded-full font-medium ${
                        employee.status === 'On Track' ? 'bg-green-100 text-green-700' :
                        employee.status === 'Needs Support' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {employee.status}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Progress</span>
                        <span>{employee.completionRate}%</span>
                      </div>
                      <ProgressBar progress={employee.completionRate} color="#8B5CF6" height="h-1" />
                      <div className="text-xs text-gray-500">
                        Current: {employee.currentModule}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-purple-600" />
              Recent Activity
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {dashboardData.activityFeed.map((activity) => {
              const IconComponent = activity.icon;
              return (
                <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div 
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: `${activity.color}15` }}
                      >
                        <IconComponent 
                          className="h-4 w-4" 
                          style={{ color: activity.color }}
                        />
                      </div>
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-900">
                          <span className="font-medium">{activity.user}</span> {activity.action}
                        </p>
                        <span className="text-xs text-gray-500">{activity.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                      {activity.project && (
                        <p className="text-xs text-gray-500 mt-1">Project: {activity.project}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="p-6 border-t border-gray-100">
            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
              View All Activity →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import { 
//   Users, 
//   TrendingUp, 
//   AlertTriangle, 
//   CheckCircle, 
//   Clock, 
//   BarChart3, 
//   Heart,
//   UserPlus,
//   Plus,
//   Flag,
//   GraduationCap,
//   Bell,
//   Activity,
//   Target,
//   Zap,
//   LogOut,
//   Settings,
//   ArrowUp,
//   ArrowDown
// } from 'lucide-react';

// // Import your existing dashboard data and components here
// // (The dashboard code from the previous artifact)

// const Dashboard = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [currentTime, setCurrentTime] = useState(new Date());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const handleLogout = async () => {
//     try {
//       await logout();
//       navigate('/login', { replace: true });
//     } catch (error) {
//       console.error('Logout failed:', error);
//     }
//   };

//   // Mock dashboard data (same as before)
//   const dashboardData = {
//     teamMetrics: {
//       totalEmployees: 147,
//       onboardedEmployees: 132,
//       activeUsers: 89,
//       inactiveUsers: 43,
//       averageTaskCompletion: 78.5,
//       currentWorkload: {
//         percentage: 82,
//         status: "High",
//         color: "#F59E0B"
//       }
//     },
//     // ... rest of your dashboard data
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header with logout functionality */}
//       <header className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             <div className="flex items-center">
//               <Zap className="h-8 w-8 text-purple-600 mr-3" />
//               <h1 className="text-xl font-bold text-gray-900">TeamSync Dashboard</h1>
//             </div>
//             <div className="flex items-center space-x-4">
//               <div className="text-sm text-gray-500">
//                 {currentTime.toLocaleTimeString()}
//               </div>
//               <button className="p-2 text-gray-400 hover:text-gray-500 relative">
//                 <Bell className="h-5 w-5" />
//                 <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
//               </button>
              
//               {/* User Menu */}
//               <div className="relative group">
//                 <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
//                   <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
//                     <span className="text-sm font-medium text-purple-700">
//                       {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
//                     </span>
//                   </div>
//                   <span className="text-sm font-medium text-gray-700">
//                     {user?.firstName || 'User'}
//                   </span>
//                 </button>
                
//                 {/* Dropdown Menu */}
//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
//                   <div className="p-3 border-b border-gray-100">
//                     <p className="text-sm font-medium text-gray-900">{user?.email}</p>
//                   </div>
//                   <div className="py-1">
//                     <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
//                       <Settings className="h-4 w-4 mr-3" />
//                       Settings
//                     </button>
//                     <button 
//                       onClick={handleLogout}
//                       className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
//                     >
//                       <LogOut className="h-4 w-4 mr-3" />
//                       Sign Out
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Welcome Message */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//         <div className="mb-8">
//           <h2 className="text-2xl font-bold text-gray-900">
//             Welcome back, {user?.firstName || 'User'}! 👋
//           </h2>
//           <p className="text-gray-600">Here's what's happening with your team today.</p>
//         </div>

//         {/* Rest of your dashboard components */}
//         {/* You can copy the rest of the dashboard content from the previous artifact */}
        
//         {/* Quick Demo Content */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//             <div className="flex items-center justify-between mb-4">
//               <div className="p-3 bg-purple-100 rounded-lg">
//                 <Users className="h-6 w-6 text-purple-600" />
//               </div>
//               <div className="flex items-center text-sm text-green-600">
//                 <ArrowUp className="h-4 w-4 mr-1" />
//                 8%
//               </div>
//             </div>
//             <div className="space-y-1">
//               <h3 className="text-2xl font-bold text-gray-900">147</h3>
//               <p className="text-sm text-gray-600">Total Employees</p>
//             </div>
//           </div>
          
//           {/* Add more metric cards as needed */}
//         </div>
        
//         {/* Success Message */}
//         <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
//           <div className="flex items-center">
//             <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
//             <p className="text-green-700 font-medium">Successfully logged in to TeamSync Dashboard!</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;