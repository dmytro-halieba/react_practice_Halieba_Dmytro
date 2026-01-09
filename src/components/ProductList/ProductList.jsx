import cn from 'classnames';

export const ProductList = ({ product }) => {
  const { id, name, category, user } = product;

  return (
    <tr data-cy="Product">
      <td className="has-text-weight-bold" data-cy="ProductId">
        {id}
      </td>

      <td data-cy="ProductName">{name}</td>

      <td data-cy="ProductCategory">
        {category ? `${category.icon} - ${category.title}` : 'No category'}
      </td>

      <td
        data-cy="ProductUser"
        className={cn({
          'has-text-link': user?.sex === 'm',
          'has-text-danger': user?.sex === 'f',
        })}
      >
        {user?.name || 'Unknown'}
      </td>
    </tr>
  );
};
