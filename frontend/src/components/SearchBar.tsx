import { useEffect, useMemo, useState } from "react";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { Song } from "@/types";
import { Search as SearchIcon } from "lucide-react";

const SearchBar = () => {
    const { searchSongs, searchResults, isSearching, clearSearch } = useMusicStore();
    const { setCurrentSong } = usePlayerStore();

    const [query, setQuery] = useState("");
    // simple debounce
    useEffect(() => {
        const t = setTimeout(() => {
            if (query.trim().length > 0) searchSongs(query.trim());
            else clearSearch();
        }, 300);
        return () => clearTimeout(t);
    }, [query, searchSongs, clearSearch]);

    const handleSelect = (song: Song) => {
        setCurrentSong(song);
        setQuery("");
        clearSearch();
    };

    return (
        <div className="relative w-full max-w-xl">
            <div className="flex items-center bg-zinc-800 rounded-md px-3 py-1">
                <SearchIcon className="size-4 text-zinc-400" />
                <input
                    className="ml-2 bg-transparent outline-none w-full text-sm"
                    placeholder="Search songs or artists..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            {searchResults.length > 0 && (
                <div className="absolute mt-2 w-full bg-zinc-900 border border-zinc-800 rounded-md shadow-lg z-20 max-h-64 overflow-auto">
                    {isSearching && <div className="p-2 text-sm text-zinc-400">Searching...</div>}
                    {searchResults.map((s) => (
                        <div
                            key={s._id}
                            className="flex items-center gap-3 p-2 hover:bg-zinc-800 cursor-pointer"
                            onClick={() => handleSelect(s)}
                        >
                            <img src={s.imageUrl} alt={s.title} className="w-10 h-10 object-cover rounded-sm" />
                            <div>
                                <div className="text-sm font-medium">{s.title}</div>
                                <div className="text-xs text-zinc-400">{s.artist}</div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default SearchBar;