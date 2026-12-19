import "../../globals.css"

import Sidebar from "@/components/sidebar";
import { Toaster } from "@/components/ui/toast"

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <html lang="en">
                <body>
                    <div className="auth-bg text-gray-900 lg:flex min-h-screen">
                        <Sidebar />
                        {children}
                    </div>        
                    <Toaster />        
                </body>
            </html>
        </>

    );
};
 
export default DashboardLayout;