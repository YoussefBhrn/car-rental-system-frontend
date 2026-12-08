export default function StatusBadge({
    status
}: {
    status: string | null | undefined
}) {
    const value = status || 'UNKNOWN';

    return (
        <span className={'badge ' + value.toLowerCase()}>
            {value}
        </span>
    );
}