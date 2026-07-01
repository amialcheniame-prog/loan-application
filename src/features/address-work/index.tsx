import React from "react";
import { useNavigate } from "react-router-dom";
import { Resolver, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { object, string, InferOutput, minLength, pipe } from "valibot";
import { Button } from "../../shared/ui/button";
import { useCategories } from "../../shared/hooks/useCategories";
import { useFormContext } from "../../shared/context/FormContext";
import cls from "../styles/form.module.scss";

const schema = object({
  workplace: pipe(
    string("Место работы должно быть строкой"),
    minLength(1, "Место работы обязательно для заполнения")
  ),
  address: pipe(
    string("Адрес проживания должен быть строкой"),
    minLength(1, "Адрес проживания обязателен для заполнения")
  ),
});

type FormData = InferOutput<typeof schema>;

const resolver = valibotResolver(schema) as unknown as Resolver<
  FormData,
  any,
  FormData
>;

const AddressWorkForm: React.FC = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useFormContext();
  const { categories, loading, error } = useCategories();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData, unknown, FormData>({
    resolver,
    defaultValues: state.data.addressWork,
  });

  const onSubmit = (data: FormData) => {
    dispatch({ type: "UPDATE_ADDRESS_WORK", payload: data });
    dispatch({ type: "SET_STEP", payload: 3 });
    navigate("/loan-application/loan-parameters");
  };

  const handleBack = () => {
    dispatch({ type: "SET_STEP", payload: 1 });
    navigate("/loan-application");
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
