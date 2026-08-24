import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import SearchBar from '../components/SearchBar'
import SearchResults from '../components/SearchResults'
import { useDebouncedValue, useTMDB } from '../hooks/useTMDB'
import { searchMulti } from '../services/tmdb'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const debounced = useDebouncedValue(query, 450)

  useEffect(() => {
    if (debounced) setParams({ q: debounced }, { replace: true })
    else setParams({}, { replace: true })
  }, [debounced]) // eslint-disable-line react-hooks/exhaustive-deps

  const { data, loading, error, refetch } = useTMDB(
    () => searchMulti(debounced),
    [debounced],
    { skip: !debounced }
  )

  const results = data?.results?.filter((r) => r.media_type !== 'collection')

  return (
    <PageTransition className="pt-28 pb-20 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-5">Search CineVerse</h1>
        <div className="max-w-xl">
          <SearchBar value={query} onChange={setQuery} autoFocus />
        </div>
      </header>

      <SearchResults
        query={debounced}
        loading={loading}
        error={error}
        results={results}
        onRetry={refetch}
      />
    </PageTransition>
  )
}
