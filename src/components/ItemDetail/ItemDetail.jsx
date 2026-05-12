import { Item } from "../Item/Item";

export const ItemDetail = ({ item }) => {
  return (
    <Item {...item}>
       <button className="btn primary">Agregar al carrito</button>  {/* Va a aparecer adentro del children en Item.jsx */}
    </Item>
  );
};
