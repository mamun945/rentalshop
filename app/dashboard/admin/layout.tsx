import { requireRole } from '@/app/lib/action/routemaintain';
import React from 'react';

const AdminLayoutPage = async({children}:{children: React.ReactNode}) => {
    await requireRole('admin')
    return children
};

export default AdminLayoutPage;