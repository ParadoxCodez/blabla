import React, { useState, useEffect } from 'react';
import './NotificationToast.css';

export const showToast = (type, title, message) => {
    window.dispatchEvent(
        new CustomEvent('showToast', { detail: { type, title, message } })
    );
};

const NotificationToast = () => {
    const [toasts, setToasts] = useState([]);

    useEffect(() => {
        const handleToastEvent = (e) => {
            const { type, title, message } = e.detail;
            const id = Date.now();
            setToasts((prev) => [...prev, { id, type, title, message }]);

            setTimeout(() => {
                removeToast(id);
            }, 4000);
        };

        window.addEventListener('showToast', handleToastEvent);
        return () => window.removeEventListener('showToast', handleToastEvent);
    }, []);

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    const getIcon = (type) => {
        switch (type) {
            case 'success': return '✅';
            case 'error': return '🚨';
            case 'warning': return '⚠️';
            case 'info': return 'ℹ️';
            default: return '💬';
        }
    };

    return (
        <div className="toast-container">
            {toasts.map((toast) => (
                <div key={toast.id} className={`toast-card toast-${toast.type} slide-in-right`}>
                    <div className="toast-icon">{getIcon(toast.type)}</div>
                    <div className="toast-content">
                        <h4>{toast.title}</h4>
                        <p>{toast.message}</p>
                    </div>
                    <button className="toast-close" onClick={() => removeToast(toast.id)}>✕</button>
                    <div className={`toast-progress bg-${toast.type}`}></div>
                </div>
            ))}
        </div>
    );
};

export default NotificationToast;
