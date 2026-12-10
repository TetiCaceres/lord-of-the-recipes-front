import { useParams } from 'react-router-dom';

export default function RecipePage() {
  const { id } = useParams();

  return <h1>Recipe {id}</h1>;
}
