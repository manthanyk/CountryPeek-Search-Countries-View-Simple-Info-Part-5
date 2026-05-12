import { Link } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext'

function CountryCard({ country }) {
  const { name, cca3, flags, region, population } = country
  const { favourites, dispatch } = useFavourites()
  const isSaved = favourites.some((f) => f.cca3 === cca3)

  const handleFav = (e) => {
    e.stopPropagation()
    if (isSaved) {
      dispatch({ type: 'REMOVE_FAVOURITE', payload: cca3 })
    } else {
      dispatch({ type: 'ADD_FAVOURITE', payload: country })
    }
  }

  return (
    <Link to={`/country/${cca3}`}>
      <div className="card">
        <div className="card__flag">
          <img src={flags.svg} alt={`${name.common}'s flag`} />
        </div>
        <div className="card__body">
          <h3>{name.common}</h3>
          <p><strong>Region:</strong> {region}</p>
          <p><strong>Population:</strong> {population.toLocaleString()}</p>
          <button
            className={`fav-btn ${isSaved ? 'fav-btn--saved' : ''}`}
            onClick={handleFav}
          >
            {isSaved ? '♥ Saved' : '♡ Save'}
          </button>
        </div>
      </div>
    </Link>
  )
}

export default CountryCard
