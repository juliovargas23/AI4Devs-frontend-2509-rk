import { ArrowLeft } from 'react-bootstrap-icons';
import styles from './PageHeader.module.css';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
}

export const PageHeader = ({ title, subtitle, onBack }: PageHeaderProps) => (
  <div className={`${styles.header} shadow-sm`}>
    <div className="d-flex align-items-center gap-3">
      {onBack && (
        <button
          type="button"
          className={styles.backButton}
          onClick={onBack}
          aria-label="Volver a posiciones"
        >
          <ArrowLeft size={20} />
        </button>
      )}
      <div>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </div>
  </div>
);
