'use client';

import { useEffect, useState } from 'react';

interface DateDisplayProps {
  date: Date;
  format?: 'full' | 'date' | 'time';
}

export default function DateDisplay({ date, format = 'full' }: DateDisplayProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return consistent server-side format
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    if (format === 'date') {
      return <>{`${year}-${month}-${day}`}</>;
    }
    if (format === 'time') {
      return <>{`${hours}:${minutes}`}</>;
    }
    return <>{`${year}-${month}-${day} ${hours}:${minutes}`}</>;
  }

  // Client-side: use locale string
  if (format === 'date') {
    return <>{date.toLocaleDateString()}</>;
  }
  if (format === 'time') {
    return <>{date.toLocaleTimeString()}</>;
  }
  return <>{date.toLocaleString()}</>;
}
