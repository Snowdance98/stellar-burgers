import { createSelector } from '@reduxjs/toolkit';

import { RootState } from '../store';

export const selectConstructorBun = (state: RootState) =>
  state.burgerConstructor?.bun ?? null;

export const selectConstructorIngredients = (state: RootState) =>
  state.burgerConstructor?.ingredients ?? [];

export const selectConstructorItems = createSelector(
  [selectConstructorBun, selectConstructorIngredients],
  (bun, ingredients) => ({ bun, ingredients })
);

export const selectIngredientCounters = createSelector(
  selectConstructorItems,
  ({ bun, ingredients }) => {
    const counters: Record<string, number> = {};

    ingredients.forEach((ingredient) => {
      counters[ingredient._id] = (counters[ingredient._id] ?? 0) + 1;
    });

    if (bun) {
      counters[bun._id] = 2;
    }

    return counters;
  }
);
