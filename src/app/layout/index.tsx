import React, { ReactNode } from "react";
import cls from "./layout.module.scss";
interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className={cls.layout}>
      <div className={cls.container}>
        <div className={cls.header}>
          <h1>Заявка на займ</h1>
        </div>
        <main className={cls.main}>{children}</main>
      </div>
    </div>
  );
};
