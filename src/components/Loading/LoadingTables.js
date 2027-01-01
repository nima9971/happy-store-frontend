import "./SkeletonTable.css";

export default function SkeletonTable({ header = [], rows = 8 }) {
  // columns = ID | ...header columns... | Action
  const columnCount = header.length + 2;

  return (
    <div className="users-contaienr">
      <table className="users-table skeleton-table">
        <thead>
          <tr>
            {Array.from({ length: columnCount }).map((_, i) => (
              <th key={i}>
                <div className="skeleton-bar skeleton-bar--header" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r} style={{ animationDelay: `${r * 60}ms` }} className="skeleton-row">
              {Array.from({ length: columnCount }).map((_, c) => {
                const isFirst = c === 0;
                const isLast = c === columnCount - 1;
                const headerItem = c >= 1 && c <= header.length ? header[c - 1] : null;

                return (
                  <td key={c}>
                    {isFirst && <div className="skeleton-bar skeleton-bar--sm" />}
                    {isLast && (
                      <div className="skeleton-actions">
                        <div className="skeleton-square" />
                        <div className="skeleton-square" />
                      </div>
                    )}
                    {!isFirst && !isLast && (
                      headerItem?.key === "image" ? (
                        <div className="skeleton-avatar" />
                      ) : (
                        <div className="skeleton-bar" />
                      )
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}