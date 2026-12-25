import { combineReducers } from '@reduxjs/toolkit';

import constructorReducer from './BurgerConstructorSlise';
import feedReducer from './FeedSlise';
import ingredientReducer from './IngredientSlise';
import orderReducer from './OrderSlise';
import userReducer from './UserSlise';

export const rootReducer = combineReducers({
  ingredients: ingredientReducer,
  user: userReducer,
  feed: feedReducer,
  order: orderReducer,
  constructorItems: constructorReducer,
  userOrder: orderReducer,
});
