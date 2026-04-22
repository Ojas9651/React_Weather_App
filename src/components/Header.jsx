import SearchBar from "./SearchBar";

import CloudQueueIcon from '@mui/icons-material/CloudQueue';

const Header = () => {
    return (
        <>
            <div id="header-container">
                <div id="logo-container">
                    <h1 style={{fontSize: "30px"}}>The weather App</h1>
                    <h3 id="date">{new Date().toDateString()}</h3>
                    <CloudQueueIcon />
                </div>
                <div id="search-bar-container">
                    <SearchBar />
                </div>
            </div>
        </>
    )
}

export default Header;