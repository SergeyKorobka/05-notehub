import { keepPreviousData, useQuery } from '@tanstack/react-query';
import NoteList from '../NoteList/NoteList';
import css from './App.module.css';
import { fetchNotes } from '../../services/noteService';
import Pagination from '../Pagination/Pagination';
import { useState } from 'react';
import Modal from '../Modal/Modal';
import NoteForm from '../NoteForm/NoteForm';
import SearchBox from '../SearchBox/SearchBox';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import Loader from '../Loader /Loader';
import NoContent from '../NoContent/NoContent';
import { useDebouncedCallback } from 'use-debounce';

export default function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isOpenModal, setIsOpenModal] = useState(false);
  const { data, isSuccess, isError, isLoading } = useQuery({
    queryKey: ['notes', page, search],
    queryFn: () => fetchNotes(search, page),
    placeholderData: keepPreviousData,
  });

  const handleChange = useDebouncedCallback((search: string) => {
    setSearch(search);
    setPage(1);
  }, 300);

  const hasData = isSuccess && data.notes.length > 0;
  const isNoContent = isSuccess && data.notes.length === 0;
  const isPaginated = isSuccess && data.totalPages > 1;
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox search={search} setSearch={handleChange} />
        {isPaginated && (
          <Pagination
            totalPages={data.totalPages}
            page={page}
            setPage={setPage}
          />
        )}
        <button className={css.button} onClick={() => setIsOpenModal(true)}>
          Create note +
        </button>
      </header>

      {isError && <ErrorMessage />}
      {isLoading && <Loader />}
      {isNoContent && <NoContent />}
      {hasData && <NoteList notes={data.notes} />}

      {isOpenModal && (
        <Modal onClose={() => setIsOpenModal(false)}>
          <NoteForm closeModal={() => setIsOpenModal(false)} />
        </Modal>
      )}
    </div>
  );
}
