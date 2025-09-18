import { useAuth } from '../context/UseAuth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';

// Sidebar.jsx
const Sidebar = ({ open, setView, toggleSidebar, role }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [userType, setUserType] = useState(null);

    useEffect(() => {
        // if (user?.role) {
        //     setUserType(user.role);
 
        //     // console.log("Sidebar user:", user);
        //     // console.log("Sidebar userType:", user.role);

        // }
        setUserType(role);
    }, [role]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleClick = (viewName) => {
        setView(viewName);
        toggleSidebar(); // close sidebar after selecting
    };

    const getDashboardItem = () => {
        // if (!user) return 'KYC Dashboard';

        switch (userType) {
            case 'admin':
                return (<nav className="flex flex-col p-4 space-y-4">
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('dashboard')}
                    >
                        📄 Dashboard
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('profile')}
                    >
                        📄 Profile
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('manage checkers')}
                    >
                        📝 Manage Checkers
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('manage applications')}
                    >
                        📄 Manage Applications
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('reports')}
                    >
                        📄 Reports
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('notifications')}
                    >
                        📄 Notifications
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('system settings')}
                    >
                        📄 System Settings
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('help')}
                    >
                        📄 Help
                    </button>
                </nav>);
            case 'checker':
                return (<nav className="flex flex-col p-4 space-y-4">
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('dashboard')}
                    >
                        📄 Dashboard
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('profile')}
                    >
                        📄 Profile
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('Upload data')}
                    >
                        📄 Upload data
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('user applications')}
                    >
                        📝 User Applications
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('verification status')}
                    >
                        📄 Verification Status
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('notifications')}
                    >
                        📄 Notifications
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('help')}
                    >
                        📄 Help
                    </button>
                </nav>);
            case 'client':
                return (<nav className="flex flex-col p-4 space-y-4">
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('dashboard')}
                    >
                        📄 Dashboard
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('profile')}
                    >
                        📄 Profile
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('KycForm')}
                    >
                        📝 Fill KYC Form
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('application status')}
                    >
                        📄 Application Status
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('notifications')}
                    >
                        📄 Notifications
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('help')}
                    >
                        📄 Help
                    </button>
                </nav>);
            default:
                return (<nav className="flex flex-col p-4 space-y-4">
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('dashboard')}
                    >
                        📄 Dashboard
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('profile')}
                    >
                        📄 Profile
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('KycForm')}
                    >
                        📝 Fill KYC Form
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('application status')}
                    >
                        📄 Application Status
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('notifications')}
                    >
                        📄 Notifications
                    </button>
                    <button
                        className="text-left cursor-pointer"
                        onClick={() => handleClick('help')}
                    >
                        📄 Help
                    </button>
                </nav>);
            // return (<div>hello</div>);
        }
    };



    return (
        <div
            className={`fixed z-20 bg-white w-64 h-[calc(100vh-100px)] shadow-md transform ${open ? 'translate-x-0' : '-translate-x-[200%]'
                } transition-transform duration-200 ease-in-out mt-2`}
        >
            <div className='mt-2 w-full flex justify-center items-center text-center p-3'>
                <p>Welcome, {user?.fullName || user?.id}</p>
            </div>
            {getDashboardItem()}
            <button
                onClick={handleLogout}
                className="m-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-[80%] cursor-pointer"
            >
                Logout
            </button>
        </div>
    );
};

export default Sidebar;
