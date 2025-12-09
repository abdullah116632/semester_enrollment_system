'use client';

import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import AdminDashboard from '@/components/AdminDashboard';
import { getAdminProfile } from '@/redux/slices/adminAuthSlice';

export default function AdminPage() {
  const { token, student } = useSelector((state) => state.adminAuth);
  const dispatch = useDispatch();
  console.log(token)
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.replace('/admin/login'); // redirect to login if not admin
    }

    dispatch(getAdminProfile());
  }, [token, router, student]);

  return <AdminDashboard />;
}
