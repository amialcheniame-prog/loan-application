import { Outlet } from "react-router-dom";
import { FormProvider } from "../shared/context/FormContext";
import { Layout } from "./layout";
export const App = () => {
  return (
    <FormProvider>
      <Layout>
        <Outlet />
      </Layout>
    </FormProvider>
  );
};
