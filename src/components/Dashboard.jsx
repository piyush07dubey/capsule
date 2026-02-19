import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logOut();
    navigate('/signin');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Welcome Back</h1>
          <button 
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-red-600 border border-red-600 rounded hover:bg-red-50"
          >
            Log Out
          </button>
        </div>
        <div className="p-6 bg-blue-50 rounded-lg border border-blue-100">
          <p className="text-blue-800 font-medium">
            Logged in successfully as: <span className="font-bold">{user.email}</span>
          </p>
          <p className="mt-2 text-slate-600">
            This is a highly restricted area. You can only see this component because your authentication token exists in the global React Context.
          </p>
        </div>
      </div>
    </div>
  );
}