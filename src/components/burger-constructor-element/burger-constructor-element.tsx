import { BurgerConstructorElementUI } from '@ui';
import { memo } from 'react';

import {
  shiftIngridientDown,
  shiftIngridientUp,
  removeIngredientConstructor,
} from '../../services/BurgerConstructorSlise';
import { useDispatch } from '../../services/store';

import type { BurgerConstructorElementProps } from './type';

export const BurgerConstructorElement = memo(function BurgerConstructorElement({
  ingredient,
  index,
  totalItems,
}: BurgerConstructorElementProps): React.JSX.Element {
  const dispatch = useDispatch();

  const handleMoveDown = (): void => {
    if (index < totalItems - 1) {
      dispatch(shiftIngridientDown(ingredient.id));
    }
  };

  const handleMoveUp = (): void => {
    if (index > 0) {
      dispatch(shiftIngridientUp(ingredient.id));
    }
  };

  const handleClose = (): void => {
    dispatch(removeIngredientConstructor(ingredient.id));
  };

  return (
    <BurgerConstructorElementUI
      ingredient={ingredient}
      index={index}
      handleMoveUp={handleMoveUp}
      handleMoveDown={handleMoveDown}
      totalItems={totalItems}
      handleClose={handleClose}
    />
  );
});
