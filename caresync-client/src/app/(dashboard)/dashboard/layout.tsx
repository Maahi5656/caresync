import "../../globals.css"

import Sidebar from "@/components/sidebar";
import { ToastContainer } from 'react-toastify';
// import { Toaster } from "@/components/ui/toast"

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <html lang="en">
                <body>
                    <div className="auth-bg text-gray-900 lg:flex min-h-screen">
                        <Sidebar />
                        {children}
                    </div>        
                    <ToastContainer
                      position="top-right"
                      autoClose={5000}
                      hideProgressBar={false}
                      newestOnTop={false}
                      closeOnClick={false}
                      rtl={false}
                      pauseOnFocusLoss
                      draggable
                      pauseOnHover
                      theme="light" 
                    />       
                </body>
            </html>
        </>

    );
};
 
export default DashboardLayout; 