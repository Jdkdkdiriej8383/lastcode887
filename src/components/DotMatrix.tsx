import { useEffect, useState } from 'react'

// Renders a phrase as a low-contrast dot-matrix artwork by rasterizing text to
// an offscreen canvas and sampling its alpha mask on a 3px grid.
export const DotMatrix: React.FC<{ lines: string[]; width?: number; height?: number; opacity?: number }> = ({
  lines = ['Создаём цифровые миры', 'и веб-подарки'],
  width = 666,
  height = 205,
  opacity = 0.18,
}) => {
  const [dots, setDots] = useState<{ x: number; y: number }[]>([])

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, 0, width, height)
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'
    ctx.fillStyle = '#ffffff'
    // substantial monospace face, two-line scale
    ctx.font = 'bold 40px "Roboto Mono", ui-monospace, monospace'
    const lineHeight = 48
    lines.forEach((line, i) => {
      ctx.fillText(line, 0, i * lineHeight)
    })

    const imageData = ctx.getImageData(0, 0, width, height)
    const data = imageData.data
    const grid = 3
    const out: { x: number; y: number }[] = []
    for (let y = 0; y < height; y += grid) {
      for (let x = 0; x < width; x += grid) {
        const alpha = data[(y * width + x) * 4 + 3]
        if (alpha > 120) {
          out.push({ x, y })
        }
      }
    }
    setDots(out)
  }, [lines, width, height])

  return (
    <svg width={width} height={height} style={{ display: 'block', margin: 0 }}>
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r="1"
          fill="#ffffff"
          fillOpacity={opacity}
        />
      ))}
    </svg>
  )
}
