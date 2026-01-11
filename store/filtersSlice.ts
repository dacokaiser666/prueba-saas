import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FiltersState {
  name: string;
  company: string;
}

const initialState: FiltersState = {
  name: "",
  company: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setNameFilter(state, action: PayloadAction<string>) {
      state.name = action.payload;
      localStorage.setItem("filters", JSON.stringify(state));
    },
    setCompanyFilter(state, action: PayloadAction<string>) {
      state.company = action.payload;
      localStorage.setItem("filters", JSON.stringify(state));
    },
    hydrateFilters(_, action: PayloadAction<FiltersState>) {
      return action.payload;
    },
  },
});

export const { setNameFilter, setCompanyFilter, hydrateFilters } =
  filtersSlice.actions;
export default filtersSlice.reducer;
