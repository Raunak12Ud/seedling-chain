const pixelHeights = [1, 2, 2, 3, 4, 5]
const grass = ["#5fbf4a", "#7ed957", "#4fae3d"]
const dirt = ["#8b5a2b", "#6b4423", "#7a4e27"]
const stone = ["#8a8a8a", "#6e6e6e"]

export function Pixels() {
  return (
    <div className="pix" aria-hidden="true">
      {pixelHeights.map((height, col) => (
        <div key={col}>
          {Array.from({ length: height }).map((_, row) => {
            const color =
              row === 0
                ? grass[(col * 2) % 3]
                : row > 2
                  ? stone[(col + row) % 2]
                  : dirt[(col + row) % 3]
            return (
              <i
                key={row}
                style={{
                  background: color,
                  animationDelay: `${((col * 3 + row * 5) % 7) * 0.4}s`,
                }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
