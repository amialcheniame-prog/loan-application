import { Outlet } from "react-router-dom";
import { FormProvider } from "../shared";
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
