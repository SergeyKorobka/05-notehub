import { useDebouncedCallback } from 'use-debounce';
import css from './SearchBox.module.css';

interface SearchBoxProps {
  search: string;
  setSearch: (search: string) => void;
}

export default function SearchBox({ search, setSearch }: SearchBoxProps) {
  const handleChange = useDebouncedCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
    },
    300
  );
  return (
    <input
      className={css.input}
      defaultValue={search}
      onChange={handleChange}
      type="text"
      placeholder="Search notes"
    />
  );
}
