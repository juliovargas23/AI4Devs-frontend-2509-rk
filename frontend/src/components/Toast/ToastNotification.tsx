import { Toast, ToastContainer } from 'react-bootstrap';
import { ToastType } from '../../hooks/useToast';
import styles from './ToastNotification.module.css';

interface ToastNotificationProps {
  show: boolean;
  message: string;
  type: ToastType;
  onClose: () => void;
}

const toastVariant: Record<ToastType, string> = {
  success: 'success',
  error: 'danger',
  info: 'info',
};

export const ToastNotification = ({
  show,
  message,
  type,
  onClose,
}: ToastNotificationProps) => {
  return (
    <ToastContainer position="top-end" className={styles.toastContainer}>
      <Toast
        bg={toastVariant[type]}
        show={show}
        onClose={onClose}
        delay={3000}
        autohide
      >
        <Toast.Header closeButton={false}>
          <strong className="me-auto">Notificación</strong>
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Cerrar notificación"
            onClick={onClose}
          >
            ×
          </button>
        </Toast.Header>
        <Toast.Body className="text-white fw-semibold">{message}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
};
