import React from 'react';
import { requireRole } from '@/lib/core/server';

const PatientDashboardLayout = async({children}:{children: React.ReactNode}) => {
    
    await requireRole("patient"); 

    return children;
};

export default PatientDashboardLayout;