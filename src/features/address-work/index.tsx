import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button, useCategories, useFormContext } from "../../shared";
import cls from "../styles/form.module.scss";

const schema = yup.object({
  workplace: yup.string().required("Место работы обязательно для заполнения"),
  address: yup.string().required("Адрес проживания обязателен для заполнения"),
});

type FormData = yup.InferType<typeof schema>;

const AddressWorkForm: React.FC = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useFormContext();
  const { categories, loading, error } = useCategories();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: state.data.addressWork,
  });

  const onSubmit = (data: FormData) => {
    dispatch({ type: "UPDATE_ADDRESS_WORK", payload: data });
    dispatch({ type: "SET_STEP", payload: 3 });
    navigate("/loan-parameters");
  };

  const handleBack = () => {
    dispatch({ type: "SET_STEP", payload: 1 });
    navigate("/");
  };

  return (
    <section className={cls.form_container}>
      <h2>Шаг 2: Адрес и место работы</h2>
      <form onSubmit={handleSubmit(onSubmit)} className={cls.form}>
        <div className={cls.form_group}>
          <label htmlFor="workplace">Место работы</label>
          <select
            id="workplace"
            {...register("workplace")}
            className={errors.workplace ? cls.error : ""}
            disabled={loading}
          >
            <option value="">
              {loading ? "Загрузка..." : "Выберите место работы"}
            </option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
          {error && <span className={cls.error_message}>{error}</span>}
          {errors.workplace && (
            <span className={cls.error_message}>
              {errors.workplace.message}
            </span>
          )}
        </div>

        <div className={cls.form_group}>
          <label htmlFor="address">Адрес проживания</label>
          <input
            type="text"
            id="address"
            {...register("address")}
            className={errors.address ? cls.error : ""}
          />
          {errors.address && (
            <span className={cls.error_message}>{errors.address.message}</span>
          )}
        </div>

        <div className={cls.form_actions}>
          <Button type="button" onClick={handleBack}>
            Назад
          </Button>
          <Button type="submit" theme="primary">
            Далее
          </Button>
        </div>
      </form>
    </section>
  );
};

export const Component = AddressWorkForm;
