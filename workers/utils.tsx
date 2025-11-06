interface InputFunType {
  Data1: number;
  Data2: number;
}

export const AddFunctionality = (params: InputFunType) => {
  try {
    let Total = params?.Data1 + params?.Data2;
    return Total;
  } catch (err) {
    return 0;
  } finally {
  }
};

export const SubFunctionality = (params: InputFunType) => {
    try {
      let Total = params?.Data1 - params?.Data2;
      return Total;
    } catch (err) {
      return 0;
    } finally {
    }
  };

  export const MultiFunctionality = (params: InputFunType) => {
    try {
      let Total = params?.Data1 * params?.Data2;
      return Total;
    } catch (err) {
      return 0;
    } finally {
    }
  };

  export const DivFunctionality = (params: InputFunType) => {
    try {
      let Total = params?.Data1 / params?.Data2;
      return Total;
    } catch (err) {
      return 0;
    } finally {
    }
  };