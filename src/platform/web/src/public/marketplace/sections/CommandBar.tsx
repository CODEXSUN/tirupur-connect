import { useState, type FormEvent } from "react";
import { SearchIcon, ArrowRightIcon } from "lucide-react";

export function CommandBar() {
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
  }

  return (
    <div className="tc-cmd">
      <form className="tc-cmd-bar" onSubmit={handleSubmit}>
        <SearchIcon className="tc-cmd-icon" size={18} />
        <input
          className="tc-cmd-input"
          placeholder="What are you sourcing?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search suppliers"
        />
        <span className="tc-cmd-kbd">⌘K</span>
        <button className="tc-cmd-submit" type="submit">
          Search <ArrowRightIcon size={14} />
        </button>
      </form>
    </div>
  );
}
