import { useState } from "react";

type Column<T> = {
    key: keyof T;
    label: string;
};

type DataTableProps<T> = {
    data: T[];
    columns: Column<T>[];
    onSelect?: (item: T) => void;
};

export default function DataTable<T extends { _id: string }>({
    data,
    columns,
    onSelect,
}: DataTableProps<T>) {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [sortKey, setSortKey] = useState<keyof T | null>(null);

    const sortedData = [...data].sort((a, b) => {
        if (!sortKey) return 0;

        return String(a[sortKey]).localeCompare(String(b[sortKey]));
    });

    const handleSelect = (item: T) => {
        setSelectedId(item._id);
        onSelect?.(item);
    };

    return (
        <table className="table">
            <thead>
                <tr>
                    {columns.map((col) => (
                        <th key={String(col.key)} onClick={() => setSortKey(col.key)}>
                            {col.label}
                        </th>
                    ))}
                </tr>
            </thead>

            <tbody>
                {sortedData.map((item) => (
                    <tr
                        key={item._id}
                        onClick={() => handleSelect(item)}
                        className={selectedId === item._id ? "selected" : ""}
                    >
                        {columns.map((col) => (
                            <td key={String(col.key)}>{String(item[col.key])}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}