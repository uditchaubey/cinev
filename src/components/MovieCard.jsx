import MediaCard from './MediaCard'

export default function MovieCard({ item, genreLookup }) {
  return <MediaCard item={item} mediaType="movie" genreLookup={genreLookup} />
}
