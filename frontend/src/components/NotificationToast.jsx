import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

// [S6 Challenge 3] global green toast, auto-hidden after 3 seconds
export default function NotificationToast() {
  const { message, visible } = useSelector((s) => s.ui);
  const dispatch = useDispatch();

  // The timeout is cleaned up on unmount / re-run -> no memory leak ([S5] rule)
  useEffect(() => {
    if (!visible) return undefined;
    const timerId = setTimeout(() => dispatch(hideToast()), 3000);
    return () => clearTimeout(timerId);
  }, [visible, message, dispatch]);

  if (!visible) return null;
  return <div className="toast">{message}</div>;
}
