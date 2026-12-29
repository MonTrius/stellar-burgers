import { BurgerIngredientUI } from '@ui';
import { memo } from 'react';
import { useLocation } from 'react-router-dom';

import { addIngredientConstructor } from '../../services/BurgerConstructorSlise';
import { useDispatch } from '../../services/store';

import type { TBurgerIngredientProps } from './type';

export const BurgerIngredient = memo(function BurgerIngredient({
  ingredient,
  count,
}: TBurgerIngredientProps): React.JSX.Element {
  const location = useLocation();
  const dispatch = useDispatch();
  const handleAdd = (): void => {
    dispatch(addIngredientConstructor(ingredient));
  };

  return (
    <BurgerIngredientUI
      ingredient={ingredient}
      locationState={{ background: location }}
      count={count}
      handleAdd={handleAdd}
    />
  );
});
