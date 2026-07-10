import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: "NORMAL",

  risk: 25,

  message: "Plant operating normally.",

  chartData: [20, 22, 24, 23, 25, 24, 25],
};

const simulationSlice = createSlice({
  name: "simulation",

  initialState,

  reducers: {
    normal(state) {
      state.mode = "NORMAL";
      state.risk = 25;
      state.message = "Plant operating normally.";
      state.chartData = [20, 22, 24, 23, 25, 24, 25];
    },

    gasLeak(state) {
      state.mode = "GAS LEAK";
      state.risk = 92;
      state.message = "Critical gas leak detected in Zone A.";
      state.chartData = [22, 30, 45, 58, 71, 84, 92];
    },

    fire(state) {
      state.mode = "FIRE";
      state.risk = 96;
      state.message = "Fire detected near Boiler Section.";
      state.chartData = [25, 36, 52, 69, 82, 90, 96];
    },

    explosion(state) {
      state.mode = "EXPLOSION";
      state.risk = 100;
      state.message = "Explosion risk extremely high.";
      state.chartData = [40, 55, 70, 82, 91, 98, 100];
    },
  },
});

export const {
  normal,
  gasLeak,
  fire,
  explosion,
} = simulationSlice.actions;

export default simulationSlice.reducer;