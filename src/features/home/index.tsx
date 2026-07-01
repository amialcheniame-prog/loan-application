import React from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "../../shared/ui/button";
import cls from "../styles/form.module.scss";

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/loan-application");
  };

  return (
    <section className={cls.form_container}>
      <Button type="button" onClick={handleBack} theme="primary">
        Далее
      </Button>
    </section>
  );
};

export const Component = Home;
