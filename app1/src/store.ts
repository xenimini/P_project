import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

type Animal = {
  id: string;
  type: 'panda' | 'other';
  x: number;
  y: number;
};

type GameState = {
  score: number;
  animals: Animal[];
  gameOver: boolean;
};

const initialState: GameState = {
  score: 0,
  animals: [],
  gameOver: false,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    addAnimal: (state, action: PayloadAction<Animal>) => {
      state.animals.push(action.payload);
    },
    removeAnimal: (state, action: PayloadAction<string>) => {
      const animal = state.animals.find((a) => a.id === action.payload);
      if (animal) {
        if (animal.type === 'panda') {
          state.gameOver = true;
        } else {
          state.score += 10;
        }
        state.animals = state.animals.filter((a) => a.id !== action.payload);
      }
    },
    resetGame: (state) => {
      state.score = 0;
      state.animals = [];
      state.gameOver = false;
    },
  },
});

export const { addAnimal, removeAnimal, resetGame } = gameSlice.actions;

export const store = configureStore({
  reducer: {
    game: gameSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;