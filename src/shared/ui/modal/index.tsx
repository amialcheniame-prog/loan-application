import React from "react";
import { Button } from "../button";
import cls from "./modal.module.scss";
import { Portal } from "./modal-portal";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <Portal>
      <div className={cls.modal} onClick={handleBackdropClick}>
        <div className={cls.modal_content}>
          <div className={cls.modal_header}>
            <h3>{title}</h3>
            <button className={cls.modal_close} onClick={onClose}>
              ×
            </button>
          </div>
          <div className={cls.modal_body}>{children}</div>
          <div className={cls.modal_footer}>
            <Button theme="primary" onClick={onClose}>
              Закрыть
            </Button>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default Modal;
