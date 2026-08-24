import MediaCard from './MediaCard'

export default function TVCard({ item, genreLookup }) {
  return <MediaCard item={item} mediaType="tv" genreLookup={genreLookup} />
}
