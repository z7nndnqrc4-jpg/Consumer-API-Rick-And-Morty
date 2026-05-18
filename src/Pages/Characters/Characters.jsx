import { useState, useEffect, useRef } from 'react'
import './Characters.css'
import CardCharacter from '../../Components/CardsCharacters/CardsCharacters'
import { Link } from 'react-router-dom'

const PAGE_SIZE = 20

const Characters = () => {
  const [allCharacters, setAllCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [speciesFilter, setSpeciesFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [filterOpen, setFilterOpen] = useState(false)
  const filterRef = useRef(null)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const first = await fetch('https://rickandmortyapi.com/api/character').then(r => r.json())
        const totalPages = first.info.pages
        const rest = await Promise.all(
          Array.from({ length: totalPages - 1 }, (_, i) =>
            fetch(`https://rickandmortyapi.com/api/character?page=${i + 2}`).then(r => r.json())
          )
        )
        setAllCharacters([first, ...rest].flatMap(d => d.results))
      } catch (err) {
        console.error('Error fetching characters:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [])

  useEffect(() => {
    const handleClick = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const species = Array.from(new Set(allCharacters.map(c => c.species))).sort()

  const filtered = allCharacters.filter(c => {
    const matchName = c.name.toLowerCase().includes(search.toLowerCase())
    const matchSpecies = speciesFilter === 'All' || c.species === speciesFilter
    return matchName && matchSpecies
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSearchChange = (e) => {
    setSearch(e.target.value)
    setPage(1)
  }

  const handleSpeciesSelect = (s) => {
    setSpeciesFilter(s)
    setPage(1)
    setFilterOpen(false)
  }

  const isFiltering = speciesFilter !== 'All'

  return (
    <div className='containerPage'>

      <div className='searchBar'>
        {/* Input estilo Spotlight */}
        <div className={`spotlightInput ${search ? 'spotlightInputActive' : ''}`}>
          <svg className='searchIcon' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
            <circle cx='11' cy='11' r='8'/><path d='m21 21-4.35-4.35'/>
          </svg>
          <input
            type='text'
            placeholder='Search character...'
            value={search}
            onChange={handleSearchChange}
          />
          {search && (
            <button className='clearBtn' onClick={() => { setSearch(''); setPage(1) }}>
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
                <path d='M18 6 6 18M6 6l12 12'/>
              </svg>
            </button>
          )}
        </div>

        {/* Botón de filtro */}
        <div className='filterWrapper' ref={filterRef}>
          <button
            className={`filterBtn ${isFiltering ? 'filterBtnActive' : ''}`}
            onClick={() => setFilterOpen(prev => !prev)}
            title='Species filter'
          >
            <svg className='filterIcon' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
              <polygon points='22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3'/>
            </svg>
            {isFiltering && (
              <span className='filterLabel'>{speciesFilter}</span>
            )}
          </button>

          {filterOpen && (
            <div className='filterDropdown'>
              <p className='filterDropdownTitle'>Species</p>
              {species.map(s => (
                <button
                  key={s}
                  className={`filterOption ${speciesFilter === s ? 'filterOptionActive' : ''}`}
                  onClick={() => handleSpeciesSelect(s)}
                >
                  {s}
                </button>
              ))}
              {isFiltering && (
                <>
                  <div className='filterDivider' />
                  <button
                    className='filterClear'
                    onClick={() => handleSpeciesSelect('All')}
                  >
                    Clear filter
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <p className='loadingText'>Loading characters...</p>
      ) : filtered.length === 0 ? (
        <p className='loadingText'>No characters found.</p>
      ) : (
        <>
          <div className='cardsContainer'>
            {paginated.map(character => (
              <Link key={character.id} to={`/characters/${character.id}`} style={{ textDecoration: 'none' }}>
                <CardCharacter
                  name={character.name}
                  image={character.image}
                  gender={character.gender}
                  status={character.status}
                  species={character.species}
                />
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className='pagination'>
              <button onClick={() => setPage(1)} disabled={page === 1} className='pageBtn'>«</button>
              <button onClick={() => setPage(p => p - 1)} disabled={page === 1} className='pageBtn'>‹</button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const start = Math.max(1, Math.min(page - 2, totalPages - 4))
                const p = start + i
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`pageBtn ${page === p ? 'pageActive' : ''}`}
                  >
                    {p}
                  </button>
                )
              })}
              <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages} className='pageBtn'>›</button>
              <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className='pageBtn'>»</button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Characters