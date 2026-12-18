'use client';

import { useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import UserTable from '@/components/UserTable';

export default function ProfilePage() {
  const [rows, setRows] = useState<{ label: string; value: string }[]>([]);

  useEffect(() => {
    const loadProfile = async () => {
      const res = await fetch('/api/profile');
      const data = await res.json();
      if (!res.ok) {
        setRows([{ label: 'error', value: data.error ?? `HTTP ${res.status}` }]);
        return;
      }
      const user_id: string = data.userId;

      const profileRows = Object.entries(data.profile || {}).map(
        ([label, value]) => ({
          label,
          value: typeof value === 'object' ? JSON.stringify(value) : `${value}`,
        })
      );

      setRows([{ label: 'user_id', value: user_id }, ...profileRows]);
    };

    loadProfile();
  }, []);

  return (
    <Stack pt={3} px={3} maxWidth={400}>
      <Typography variant="h4" mb={2}>
        Courier Profile
      </Typography>
      <UserTable rows={rows} />
    </Stack>
  );
}