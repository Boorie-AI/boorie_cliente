import { describe, it, expect } from 'vitest'
import { aRomano, marcasRomanas } from './escalaMercalli'

describe('IMM en números romanos (#326)', () => {
  it('los grados del eje por defecto', () => {
    expect(aRomano(4)).toBe('IV')
    expect(aRomano(7)).toBe('VII')
    expect(aRomano(8)).toBe('VIII')
    expect(aRomano(9)).toBe('IX')
    expect(aRomano(10)).toBe('X')
  })

  it('redondea al grado más cercano', () => {
    expect(aRomano(6.49)).toBe('VI')
    expect(aRomano(6.5)).toBe('VII')
    expect(aRomano(7.4)).toBe('VII')
  })

  it('no sale de la escala I–XII', () => {
    expect(aRomano(0)).toBe('I')
    expect(aRomano(-3)).toBe('I')
    expect(aRomano(1)).toBe('I')
    expect(aRomano(12)).toBe('XII')
    expect(aRomano(12.6)).toBe('XII')
    expect(aRomano(15)).toBe('XII')
  })
})

describe('marcas romanas de un eje en IMM', () => {
  it('un rótulo por grado entero, en el punto más cercano', () => {
    expect(marcasRomanas([4, 4.5, 5, 5.5, 6])).toEqual(['IV', null, 'V', null, 'VI'])
    expect(marcasRomanas([6.8, 7.1, 7.6, 8.2])).toEqual([null, 'VII', null, 'VIII'])
  })

  it('no rotula grados fuera del tramo cubierto', () => {
    expect(marcasRomanas([4.2, 4.6, 4.9])).toEqual([null, null, null])
    expect(marcasRomanas([6.8, 7.1, 7.9])).toEqual([null, 'VII', null])
  })

  it('los extremos con ruido de coma flotante siguen contando', () => {
    expect(marcasRomanas([3.9999999999, 7, 10.0000000001]))
      .toEqual(['IV', 'VII', 'X'])
    expect(marcasRomanas([4, 9.9999999999])).toEqual(['IV', 'X'])
  })

  it('con una rejilla gruesa no rotula un grado lejos de su punto', () => {
    expect(marcasRomanas([4, 6, 8])).toEqual(['IV', 'VI', 'VIII'])
  })

  it('ignora los huecos y una serie vacía', () => {
    expect(marcasRomanas([null, 5, 5.5])).toEqual([null, 'V', null])
    expect(marcasRomanas([])).toEqual([])
  })
})
