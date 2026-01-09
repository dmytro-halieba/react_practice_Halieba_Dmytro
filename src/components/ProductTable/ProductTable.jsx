import cn from 'classnames';
import { ProductList } from '../ProductList/ProductList';

export const ProductTable = ({ products, onSort, sortBy, sortOrder }) => {
  const getSortIcon = column => {
    if (sortBy !== column) return 'fa-sort';
    if (sortOrder === 'asc') return 'fa-sort-up';
    if (sortOrder === 'desc') return 'fa-sort-down';

    return 'fa-sort';
  };

  if (products.length === 0) {
    return (
      <p data-cy="NoMatchingMessage" className="has-text-centered">
        No products matching selected criteria
      </p>
    );
  }

  const columns = [
    { id: 'id', name: 'ID' },
    { id: 'name', name: 'Product' },
    { id: 'category', name: 'Category' },
    { id: 'user', name: 'User' },
  ];

  return (
    <table
      data-cy="ProductTable"
      className="table is-striped is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          {columns.map(column => (
            <th key={column.id}>
              <span className="is-flex is-flex-wrap-nowrap">
                {column.name}
                <a href="#/" onClick={() => onSort(column.id)}>
                  <span className="icon">
                    <i
                      data-cy="SortIcon"
                      className={cn('fas', getSortIcon(column.id))}
                    />
                  </span>
                </a>
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {products.map(product => (
          <ProductList key={product.id} product={product} />
        ))}
      </tbody>
    </table>
  );
};
