
import { GifList } from './gifs/components/GifList';
import { PreviousSearches } from './gifs/components/PreviousSearches';

import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';

import { useGifs } from './gifs/hooks/useGifs';


export const GifsApp = () => {

  const {gifs,previousTerm,handleTermClicked,handleSearch} = useGifs();

  return (
    <>
    <CustomHeader title={'Buscador de Gifs'} description='Descubre y comparte el gif perfecto'/>
    <SearchBar placeholder={'Busca lo que quieres'}
    onQuery={handleSearch}/>
    <PreviousSearches searches={previousTerm} onLabelClicked={handleTermClicked}/>
    <GifList gifs={gifs}/>
    </>
  )
}
