import React, { createContext, useContext, useReducer, ReactNode } from "react";

export interface FormData {
  personalData: {
    phone: string;
    firstName: string;
    lastName: string;
    gender: string;
  };
  addressWork: {
    workplace: string;
    address: string;
  };
  loanParameters: {
    amount: number;
    term: number;
  };
}

interface FormState {
  data: FormData;
  currentStep: number;
}

type FormAction =
  | { type: "UPDATE_PERSONAL_DATA"; payload: Partial<FormData["personalData"]> }
  | { type: "UPDATE_ADDRESS_WORK"; payload: Partial<FormData["addressWork"]> }
  | {
      type: "UPDATE_LOAN_PARAMETERS";
      payload: Partial<FormData["loanParameters"]>;
    }
  | { type: "SET_STEP"; payload: number }
  | { type: "RESET_FORM" };

const initialState: FormState = {
  data: {
    personalData: {
      phone: "",
      firstName: "",
      lastName: "",
      gender: "",
    },
    addressWork: {
      workplace: "",
      address: "",
    },
    loanParameters: {
      amount: 200,
      term: 10,
    },
  },
  currentStep: 1,
};

const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case "UPDATE_PERSONAL_DATA":
      return {
        ...state,
        data: {
          ...state.data,
          personalData: { ...state.data.personalData, ...action.payload },
        },
      };
    case "UPDATE_ADDRESS_WORK":
      return {
        ...state,
        data: {
          ...state.data,
          addressWork: { ...state.data.addressWork, ...action.payload },
        },
      };
    case "UPDATE_LOAN_PARAMETERS":
      return {
        ...state,
        data: {
          ...state.data,
          loanParameters: { ...state.data.loanParameters, ...action.payload },
        },
      };
    case "SET_STEP":
      return {
        ...state,
        currentStep: action.payload,
      };
    case "RESET_FORM":
      return initialState;
    default:
      return state;
  }
};

interface FormContextType {
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};
