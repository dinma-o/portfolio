import { pixelArt } from '../pixelArt.js'

// Renders one of the design's pixel-art pieces. Decorative by default.
export default function PixelArt({ name, width, height, className, style, preserveAspectRatio }) {
  const art = pixelArt[name]
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={art.viewBox}
      shapeRendering="crispEdges"
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      style={style}
    >
      {art.paths.map(([fill, d], i) => <path key={i} fill={fill} d={d} />)}
    </svg>
  )
}
