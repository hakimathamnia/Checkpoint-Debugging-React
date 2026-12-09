// Controlled input: the value lives in App (the component that filters the list).
// SearchBar only displays it and reports each change with onQueryChange.
function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        placeholder="Search a product..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
