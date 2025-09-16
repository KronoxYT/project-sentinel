'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

interface TimeAgoProps {
  date: Date;
}

export function TimeAgo({ date }: TimeAgoProps) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    // This will only run on the client, after initial hydration
    setTimeAgo(formatDistanceToNow(new Date(date), { addSuffix: true }));
    
    // Set up an interval to update the time every minute
    const interval = setInterval(() => {
      setTimeAgo(formatDistanceToNow(new Date(date), { addSuffix: true }));
    }, 60000);

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [date]);

  // Render a placeholder on the server and initial client render
  if (!timeAgo) {
    return null; // Or a loading skeleton
  }

  return <>{timeAgo}</>;
}
