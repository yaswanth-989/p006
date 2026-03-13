import React, { useEffect, useState } from 'react';
import './Toast.css';

const Toast = ({ toastData }) => {
  const IMGURL = import.meta.env.BASE_URL;
  const [toast, setToast] = useState([]);

  const toastDetails = {
    success: { icon: "success.png", title: "Success:" },
    error: { icon: "error.png", title: "Error:" },
    warning: { icon: "warning.png", title: "Warning:" }
  };

  useEffect(() => {
    if (!toastData.type) return;

    // Use functional update to avoid stale state
    setToast(prev => [...prev, toastData]);

    const timer = setTimeout(() => {
      closeToast(toastData.id);
    }, 5000);

    return () => clearTimeout(timer);
  }, [toastData]);

  function closeToast(id) {
    setToast(prev => prev.filter(ele => ele.id !== id));
  }

  return (
    <ul className="toast" aria-live="polite">
      {toast.map(ele => {
        const details = toastDetails[ele.type] || { icon: "", title: "" };
        return (
          <li key={ele.id} className={ele.type} role="alert">
            <label onClick={() => closeToast(ele.id)}>&times;</label>
            <div>
              <img src={IMGURL + details.icon} alt={ele.type} />
              <span>{details.title} {ele.message}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default Toast;