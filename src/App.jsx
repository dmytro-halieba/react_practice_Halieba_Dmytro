/* eslint-disable jsx-a11y/accessible-emoji */
import cn from 'classnames';
import { useState } from 'react';

import './App.scss';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';

import { ProductTable } from './components/ProductTable';

function getCategoryById(categoryId) {
  return categoriesFromServer.find(category => category.id === categoryId);
}

function getUserById(userId) {
  return usersFromServer.find(user => user.id === userId) || null;
}

export const products = productsFromServer.map(product => {
  const category = getCategoryById(product.categoryId);
  const user = category ? getUserById(category.ownerId) : null;

  return {
    ...product,
    category,
    user,
  };
});

export const App = () => {
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedCategiriesIds, setSelectedCategiriesIds] = useState([]);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);

  const toggleCategory = id => {
    setSelectedCategiriesIds(prevIds => {
      if (prevIds.includes(id)) {
        return prevIds.filter(item => item !== id);
      }

      return [...prevIds, id];
    });
  };

  const handleSort = column => {
    if (column !== sortBy) {
      setSortBy(column);
      setSortOrder('asc');

      return;
    }

    switch (sortOrder) {
      case 'asc':
        setSortOrder('desc');
        break;

      case 'desc':
        setSortBy(null);
        setSortOrder(null);
        break;

      default:
        setSortOrder('asc');
        break;
    }
  };

  const resetAllFilters = () => {
    setSelectedUserId(null);
    setSelectedCategiriesIds([]);
    setQuery('');
    setSortBy(null);
    setSortOrder(null);
  };

  let visibleProducts = products.filter(product => {
    const nomalizedQuery = query.trim().toLowerCase();

    const matchUser = !selectedUserId || product.user?.id === selectedUserId;
    const matchCategory =
      selectedCategiriesIds.length === 0 ||
      selectedCategiriesIds.includes(product.categoryId);
    const matchQuery = product.name.toLowerCase().includes(nomalizedQuery);

    return matchUser && matchCategory && matchQuery;
  });

  if (sortBy && sortOrder) {
    visibleProducts = [...visibleProducts].sort((a, b) => {
      let valA;
      let valB;

      switch (sortBy) {
        case 'id':
          valA = a.id;
          valB = b.id;
          break;
        case 'name':
          valA = a.name;
          valB = b.name;
          break;
        case 'category':
          valA = a.category?.title || '';
          valB = b.category?.title || '';
          break;
        case 'user':
          valA = a.user?.name || '';
          valB = b.user?.name || '';
          break;
        default:
          return 0;
      }

      if (sortOrder === 'asc') {
        return typeof valA === 'number'
          ? valA - valB
          : valA.localeCompare(valB);
      }

      return typeof valA === 'number' ? valB - valA : valB.localeCompare(valA);
    });
  }

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Product Categories</h1>

        <div className="block">
          <nav className="panel">
            <p className="panel-heading">Filters</p>

            <p className="panel-tabs has-text-weight-bold">
              <a
                data-cy="FilterUser"
                href="#/"
                className={cn({ 'is-active': !selectedUserId })}
                onClick={() => setSelectedUserId(null)}
              >
                All
              </a>

              {usersFromServer.map(user => (
                <a
                  key={user.id}
                  data-cy="FilterUser"
                  href="#/"
                  className={cn({ 'is-active': selectedUserId === user.id })}
                  onClick={() => setSelectedUserId(user.id)}
                >
                  {user.name}
                </a>
              ))}
            </p>

            <div className="panel-block">
              <p className="control has-icons-left has-icons-right">
                <input
                  data-cy="SearchField"
                  type="text"
                  className="input"
                  placeholder="Search"
                  onChange={event => setQuery(event.target.value)}
                  value={query}
                />

                <span className="icon is-left">
                  <i className="fas fa-search" aria-hidden="true" />
                </span>

                {query && (
                  <span className="icon is-right">
                    {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
                    <button
                      data-cy="ClearButton"
                      type="button"
                      className="delete"
                      onClick={() => setQuery('')}
                    />
                  </span>
                )}
              </p>
            </div>

            <div className="panel-block is-flex-wrap-wrap">
              <a
                data-cy="Category"
                className={cn('button is-success mr-6', {
                  'is-outlined': selectedCategiriesIds.length > 0,
                })}
                href="#/"
                onClick={() => setSelectedCategiriesIds([])}
              >
                All
              </a>

              {categoriesFromServer.map(category => (
                <a
                  key={category.id}
                  data-cy="Category"
                  className={cn('button mr-2 my-1', {
                    'is-info': selectedCategiriesIds.includes(category.id),
                  })}
                  href="#/"
                  onClick={() => toggleCategory(category.id)}
                >
                  {category.title}
                </a>
              ))}
            </div>

            <div className="panel-block">
              <a
                data-cy="ResetAllButton"
                href="#/"
                className="button is-link is-outlined is-fullwidth"
                onClick={resetAllFilters}
              >
                Reset all filters
              </a>
            </div>
          </nav>
        </div>

        <div className="box table-container">
          <ProductTable
            products={visibleProducts}
            onSort={handleSort}
            sortBy={sortBy}
            sortOrder={sortOrder}
          />
        </div>
      </div>
    </div>
  );
};
