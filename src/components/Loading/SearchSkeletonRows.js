import "./SkeletonTable.css"; // Reuse the styles you already have!

export default function SearchSkeletonRows({ header = [], rows = 4 }) {
  const columnCount = header.length + 2;

  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr 
          key={`search-skeleton-${r}`} 
          className="skeleton-row"
          style={{ animationDelay: `${r * 60}ms` }}
        >
          {Array.from({ length: columnCount }).map((_, c) => {
            const isFirst = c === 0;
            const isLast = c === columnCount - 1;
            const headerItem = c >= 1 && c <= header.length ? header[c - 1] : null;

            return (
              <td key={`cell-${c}`}>
                {/* 1. First Column (ID) */}
                {isFirst && <div className="skeleton-bar skeleton-bar--sm" />}
                
                {/* 2. Last Column (Actions) */}
                {isLast && (
                  <div className="skeleton-actions">
                    <div className="skeleton-square" />
                    <div className="skeleton-square" />
                  </div>
                )}
                
                {/* 3. Middle Columns (Data/Images) */}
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
    </>
  );
}