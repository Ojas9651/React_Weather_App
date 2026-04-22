import { useContext, useState } from "react";
import { WeatherContext } from "./WeatherContext"

const SearchBar = () => {

    const { setLocation } = useContext(WeatherContext);
    const [input, setInput] = useState("");

    const handleKeyDown = (e) => {
        if(e.key === "Enter"){
            setLocation(input);
        }
    }

    return (
        <>
            <div>
                <label htmlFor="search" />
                <input 
                    id="search-bar" 
                    type="text" 
                    placeholder="Type you City"
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                />    
            </div>
        </>
    )
}

export default SearchBar;