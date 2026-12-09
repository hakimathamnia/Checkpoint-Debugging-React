import { useState } from "react";

function SearchBar({ query }) {
  const [text, setText] = useState(query);

  return (
    <div className="search-bar">
      <input
        type="search"
        placeholder="Search a product..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
