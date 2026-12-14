import type { ChangeEvent } from "react";
import TextField from "@mui/material/TextField";

type SearchBarProps = {
    query: string;
    onQueryChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export function SearchBar({ query, onQueryChange }: SearchBarProps) {
    return (
        <TextField
            fullWidth
            size="small"
            label="Search by title"
            value={query}
            onChange={onQueryChange}
        />
    );
}
