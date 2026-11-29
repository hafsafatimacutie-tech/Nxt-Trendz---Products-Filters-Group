import {BsSearch} from 'react-icons/bs'

import './index.css'

const FiltersGroup = props => {
  const {
    searchInput,
    categoryOptions,
    ratingsList,
    activeCategoryId,
    activeRatingId,
    changeSearchInput,
    enterSearchInput,
    changeCategory,
    changeRating,
    clearFilters,
  } = props

  const onChangeSearchInput = event => changeSearchInput(event.target.value)


  const onEnterSearchInput = event => {
  if (event.key === 'Enter' && searchInput.trim() !== '') {
    enterSearchInput()
  }
}

  const renderSearchInput = () => (
    <div className="search-input-container">
      <input
        value={searchInput}
        type="search"
        className="search-input"
        placeholder="Search"
        onChange={onChangeSearchInput}
        onKeyDown={onEnterSearchInput}
      />
      <BsSearch className="search-icon" />
    </div>
  )

  const renderCategoriesList = () =>
    categoryOptions.map(category => {
      const isActive = category.categoryId === activeCategoryId
      const categoryClassName = isActive
        ? 'category-name active-category-name'
        : 'category-name'

      return (
        <li
          className="category-item"
          key={category.categoryId}
          onClick={() => changeCategory(category.categoryId)}
        >
          <p className={categoryClassName}>{category.name}</p>
        </li>
      )
    })

  const renderRatingsList = () =>
    ratingsList.map(rating => {
      const isActive = rating.ratingId === activeRatingId
      const ratingClassName = isActive ? 'and-up active-rating' : 'and-up'

      return (
        <li
          className="rating-item"
          key={rating.ratingId}
          onClick={() => changeRating(rating.ratingId)}
        >
          <img
            src={rating.imageUrl}
            alt={`rating ${rating.ratingId}`}
            className="rating-image"
          />
          <p className={ratingClassName}>& up</p>
        </li>
      )
    })

  return (
    <div className="filters-group-container">
      {renderSearchInput()}
      <h1 className="category-heading">Category</h1>
      <ul className="categories-list">{renderCategoriesList()}</ul>
      <h1 className="rating-heading">Rating</h1>
      <ul className="ratings-list">{renderRatingsList()}</ul>
      <button
        type="button"
        className="clear-filters-btn"
        onClick={clearFilters}
      >
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup
