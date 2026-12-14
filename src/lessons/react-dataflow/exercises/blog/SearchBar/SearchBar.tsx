import TextField from "@mui/material/TextField";

type SearchBarProps = {
    query: string;
    onQueryChange: (query: string) => void;
};

export function SearchBar({ query, onQueryChange }: SearchBarProps) {
    return (
        <TextField
            fullWidth
            size="small"
            label="Search by title"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
        />
    );
}
