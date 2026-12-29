import { BurgerConstructorUI } from '@ui';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  getConstructorState,
  getOrderRequest,
  getOrderModalData,
  resetModal,
  setRequest,
  getOrderBurger,
} from '../../services/BurgerConstructorSlise';
import { useDispatch, useSelector } from '../../services/store';
import { getUserData } from '../../services/UserSlise';

import type { TConstructorIngredient } from '@utils-types';

export const BurgerConstructor = (): React.JSX.Element | null => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const constructorItems = useSelector(getConstructorState);
  const orderModalData = useSelector(getOrderModalData);
  const orderRequest = useSelector(getOrderRequest);
  const isAuthenticated = useSelector(getUserData).isAuthenticated;

  const onOrderClick = (): void => {
    if (!constructorItems.bun) return;
    if (!isAuthenticated) {
      void navigate('/login');
      return;
    }
    dispatch(setRequest(true));
    void dispatch(getOrderBurger(orderIngredients));
  };

  const closeOrderModal = (): void => {
    dispatch(setRequest(false));
    dispatch(resetModal());
  };

  const price = useMemo(() => {
    const { ingredients, bun } = constructorItems;
    const bunPrice = bun ? bun.price * 2 : 0;
    const ingredientsPrice = ingredients.reduce(
      (sum: number, item: TConstructorIngredient) => sum + item.price,
      0
    );
    return bunPrice + ingredientsPrice;
  }, [constructorItems]);

  const orderIngredients = useMemo(() => {
    const { ingredients, bun } = constructorItems;
    const ingredientIds = ingredients.map((i: TConstructorIngredient) => i._id);
    return bun ? [bun._id, ...ingredientIds, bun._id] : [];
  }, [constructorItems]);

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};
