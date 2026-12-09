import { requireRole } from '@/app/lib/action/routemaintain';
import React from 'react';

export const instant = false;

const OwnerLayoutPage = async({children}:{children: React.ReactNode}) => {
    await requireRole('owner')
    return children
};

export default OwnerLayoutPage;