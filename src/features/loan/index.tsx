import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button, Modal, apiService, useFormContext } from "../../shared";
import cls from "../styles/form.module.scss";

const schema = yup.object({
  amount: yup.number().min(200).max(1000).required("Сумма займа обязательна"),
  term: yup.number().min(10).max(30).required("Срок займа обязателен"),
});

type FormData = yup.InferType<typeof schema>;

const LoanParametersForm: React.FC = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useFormContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: state.data.loanParameters,
  });

  const watchedAmount = watch("amount");
  const watchedTerm = watch("term");

  const onSubmit = async (data: FormData) => {
    dispatch({ type: "UPDATE_LOAN_PARAMETERS", payload: data });
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const fullName = `${state.data.personalData.firstName} ${state.data.personalData.lastName}`;
      const response = await apiService.submitApplication({ title: fullName });

      if (response.success) {
        setIsModalOpen(true);
      } else {
        setSubmitError(
          response.message || "Произошла ошибка при отправке заявки"
        );
      }
    } catch (error) {
      setSubmitError("Произошла ошибка при отправке заявки");
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    dispatch({ type: "SET_STEP", payload: 2 });
    navigate("/address-work");
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    reset();
    dispatch({ type: "RESET_FORM" });
    navigate("/");
  };

  return (
    <>
      <section className={cls.form_container}>
        <h2>Шаг 3: Параметры займа</h2>
        <form onSubmit={handleSubmit(onSubmit)} className={cls.form}>
          <div className={cls.form_group}>
            <label htmlFor="amount">Сумма займа: ${watchedAmount}</label>
            <input
              type="range"
              id="amount"
              min="200"
              max="1000"
              step="100"
              {...register("amount")}
              className={errors.amount ? cls.error : ""}
            />
            {errors.amount && (
              <span className={cls.error_message}>{errors.amount.message}</span>
            )}
          </div>

          <div className={cls.form_group}>
            <label htmlFor="term">Срок займа: {watchedTerm} дней</label>
            <input
              type="range"
              id="term"
              min="10"
              max="30"
              step="1"
              {...register("term")}
              className={errors.term ? cls.error : ""}
            />
            {errors.term && (
              <span className={cls.error_message}>{errors.term.message}</span>
            )}
          </div>

          {submitError && (
            <div className={cls.form_group}>
              <span className={cls.error_message}>{submitError}</span>
            </div>
          )}

          <div className={cls.form_actions}>
            <Button type="button" onClick={handleBack} disabled={isSubmitting}>
              Назад
            </Button>
            <Button type="submit" theme="primary" disabled={isSubmitting}>
              {isSubmitting ? "Отправка..." : "Подать заявку"}
            </Button>
          </div>
        </form>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title="Поздравляем!"
      >
        <p>
          Поздравляем, {state.data.personalData.lastName}{" "}
          {state.data.personalData.firstName}. Вам одобрена $
          {state.data.loanParameters.amount} на {state.data.loanParameters.term}{" "}
          дней.
        </p>
      </Modal>
    </>
  );
};

export const Component = LoanParametersForm;
