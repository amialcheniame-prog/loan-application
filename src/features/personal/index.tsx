import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Resolver, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { object, string, InferOutput, minLength, pipe, regex } from "valibot";
import { Button } from "../../shared/ui/button";
import { useFormContext } from "../../shared/context/FormContext";
import cls from "../styles/form.module.scss";
import {
  formatPhoneNumber,
  validatePhoneNumber,
} from "../../shared/utils/phoneMask";

const schema = object({
  phone: pipe(
    string("Телефон должен быть строкой"),
    minLength(1, "Телефон обязателен для заполнения"),
    regex(/^0\d{3}\s\d{3}\s\d{3}$/, "Неверный формат телефона (0XXX XXX XXX)")
  ),
  firstName: pipe(
    string("Имя должно быть строкой"),
    minLength(1, "Имя обязательно для заполнения")
  ),
  lastName: pipe(
    string("Фамилия должна быть строкой"),
    minLength(1, "Фамилия обязательна для заполнения")
  ),
  gender: pipe(
    string("Пол должен быть строкой"),
    minLength(1, "Пол обязателен для заполнения")
  ),
});

type FormData = InferOutput<typeof schema>;

const resolver = valibotResolver(schema) as unknown as Resolver<
  FormData,
  any,
  FormData
>;

const PersonalDataForm: React.FC = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useFormContext();
  const [phoneValue, setPhoneValue] = useState(state.data.personalData.phone);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormData, unknown, FormData>({
    resolver,
    defaultValues: state.data.personalData,
  });

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneValue(formatted);
    setValue("phone", formatted);
  };

  const onSubmit = (data: FormData) => {
    dispatch({ type: "UPDATE_PERSONAL_DATA", payload: data });
    dispatch({ type: "SET_STEP", payload: 2 });
    navigate("/loan-application/address-work");
  };

  return (
    <div className={cls.form_container}>
      <h2>Шаг 1: Личные данные</h2>
      <form onSubmit={handleSubmit(onSubmit)} className={cls.form}>
        <div className={cls.form_group}>
          <label htmlFor="phone">Телефон</label>
          <input
            type="tel"
            id="phone"
            placeholder="0XXX XXX XXX"
            value={phoneValue}
            onChange={handlePhoneChange}
            className={errors.phone ? cls.error : ""}
          />
          {errors.phone && (
            <span className={cls.error_message}>{errors.phone.message}</span>
          )}
        </div>

        <div className={cls.form_group}>
          <label htmlFor="firstName">Имя</label>
          <input
            type="text"
            id="firstName"
            {...register("firstName")}
            className={errors.firstName ? cls.error : ""}
          />
          {errors.firstName && (
            <span className={cls.error_message}>
              {errors.firstName.message}
            </span>
          )}
        </div>

        <div className={cls.form_group}>
          <label htmlFor="lastName">Фамилия</label>
          <input
            type="text"
            id="lastName"
            {...register("lastName")}
            className={errors.lastName ? cls.error : ""}
          />
          {errors.lastName && (
            <span className={cls.error_message}>{errors.lastName.message}</span>
          )}
        </div>

        <div className={cls.form_group}>
          <label htmlFor="gender">Пол</label>
          <select
            id="gender"
            {...register("gender")}
            className={errors.gender ? cls.error : ""}
          >
            <option value="">Выберите пол</option>
            <option value="male">Мужской</option>
            <option value="female">Женский</option>
          </select>
          {errors.gender && (
            <span className={cls.error_message}>{errors.gender.message}</span>
          )}
        </div>

        <div className={cls.form_actions}>
          <Button type="submit" theme="primary">
            Далее
          </Button>
        </div>
      </form>
    </div>
  );
};

export const Component = PersonalDataForm;
