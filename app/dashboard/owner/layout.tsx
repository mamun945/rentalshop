import { requireRole } from '@/app/lib/action/routemaintain';
import React from 'react';

const OwnerLayoutPage = async({children}:{children: React.ReactNode}) => {
    await requireRole('owner')
    return children
};

export default OwnerLayoutPage;