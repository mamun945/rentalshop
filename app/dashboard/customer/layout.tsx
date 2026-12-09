import { requireRole } from '@/app/lib/action/routemaintain';
import React from 'react';

const CustomerLayoutPage = async({children}:{children: React.ReactNode}) => {
    await requireRole('customer')
    return children
};

export default CustomerLayoutPage;