import { useParams } from 'react-router-dom';

import { getIngredientData } from '../../services/IngredientSlise';
import { useSelector } from '../../services/store';
import { IngredientDetailsUI } from '../ui/ingredient-details';
import { Preloader } from '../ui/preloader';

import type { Params } from 'react-router-dom';

export const IngredientDetails = (): React.JSX.Element => {
  const { id } = useParams<Params>();
  const { ingredients, loading, error } = useSelector(getIngredientData);

  const ingredientData = ingredients.find((i) => {
    if (i._id === id) {
      return i;
    }
  });

  if (!ingredientData) {
    return <Preloader />;
  }

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    return <div>Ошибка: {error}</div>;
  }
  return <IngredientDetailsUI ingredientData={ingredientData} />;
};
