import { Search } from 'lucide-react';

type Props = {
  search: string;
  setSearch: (value: string) => void;
};

const SearchBar = (props : Props) => {
    return (

        <div className='search flex'>
            <Search className="text-white w-5 h-10" />
            <input placeholder='Which show for today?'
                className='text-white'
                // value={props.search}
                onChange={(event) => {
                    props.setSearch(event.target.value)
                }} />   
            {props.search}
        </div>
    )
}

export default SearchBar