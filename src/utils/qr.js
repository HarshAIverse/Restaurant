const QR_SIZE = 37
const DATA_CODEWORDS = 108
const ECC_CODEWORDS = 26

const multiply = (x, y) => {
  let z = 0
  for (let i = 7; i >= 0; i -= 1) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d)
    z ^= ((y >>> i) & 1) * x
  }
  return z
}

function errorCorrection(data) {
  let divisor = [1]
  let root = 1
  for (let i = 0; i < ECC_CODEWORDS; i += 1) {
    const next = new Array(divisor.length + 1).fill(0)
    divisor.forEach((coefficient, index) => {
      next[index] ^= coefficient
      next[index + 1] ^= multiply(coefficient, root)
    })
    divisor = next
    root = multiply(root, 2)
  }

  const remainder = new Array(ECC_CODEWORDS).fill(0)
  for (const byte of data) {
    const factor = byte ^ remainder.shift()
    remainder.push(0)
    for (let i = 0; i < remainder.length; i += 1) remainder[i] ^= multiply(divisor[i + 1], factor)
  }
  return remainder
}

function makeDataCodewords(value) {
  const bytes = [...new TextEncoder().encode(value)]
  if (bytes.length > 106) throw new Error('Payment QR text is too long')

  const bits = []
  const appendBits = (number, length) => {
    for (let i = length - 1; i >= 0; i -= 1) bits.push((number >>> i) & 1)
  }
  appendBits(0b0100, 4)
  appendBits(bytes.length, 8)
  bytes.forEach(byte => appendBits(byte, 8))
  appendBits(0, Math.min(4, DATA_CODEWORDS * 8 - bits.length))
  while (bits.length % 8 !== 0) bits.push(0)

  const data = []
  for (let i = 0; i < bits.length; i += 8) {
    data.push(bits.slice(i, i + 8).reduce((value, bit) => (value << 1) | bit, 0))
  }
  for (let pad = 0; data.length < DATA_CODEWORDS; pad += 1) data.push(pad % 2 === 0 ? 0xec : 0x11)
  return data
}

function placeFinder(matrix, left, top) {
  for (let dy = -1; dy <= 7; dy += 1) {
    for (let dx = -1; dx <= 7; dx += 1) {
      const x = left + dx
      const y = top + dy
      if (x < 0 || y < 0 || x >= QR_SIZE || y >= QR_SIZE) continue
      const inFinder = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6
      const dark = inFinder && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4))
      matrix[y][x] = dark
    }
  }
}

function reserveFormat(matrix) {
  for (let i = 0; i <= 5; i += 1) matrix[i][8] = false
  matrix[7][8] = false
  matrix[8][8] = false
  matrix[8][7] = false
  for (let i = 9; i < 15; i += 1) matrix[8][14 - i] = false
  for (let i = 0; i < 8; i += 1) matrix[8][QR_SIZE - 1 - i] = false
  for (let i = 8; i < 15; i += 1) matrix[QR_SIZE - 15 + i][8] = false
  matrix[QR_SIZE - 8][8] = true
}

function placeFormatBits(matrix, mask) {
  const data = (0b01 << 3) | mask
  let remainder = data
  for (let i = 0; i < 10; i += 1) remainder = (remainder << 1) ^ (((remainder >>> 9) & 1) * 0x537)
  const bits = ((data << 10) | remainder) ^ 0x5412
  const bit = i => ((bits >>> i) & 1) !== 0
  for (let i = 0; i <= 5; i += 1) matrix[i][8] = bit(i)
  matrix[7][8] = bit(6)
  matrix[8][8] = bit(7)
  matrix[8][7] = bit(8)
  for (let i = 9; i < 15; i += 1) matrix[8][14 - i] = bit(i)
  for (let i = 0; i < 8; i += 1) matrix[8][QR_SIZE - 1 - i] = bit(i)
  for (let i = 8; i < 15; i += 1) matrix[QR_SIZE - 15 + i][8] = bit(i)
  matrix[QR_SIZE - 8][8] = true
}

export function makeQrMatrix(value) {
  const matrix = Array.from({ length: QR_SIZE }, () => new Array(QR_SIZE).fill(null))
  placeFinder(matrix, 0, 0)
  placeFinder(matrix, QR_SIZE - 7, 0)
  placeFinder(matrix, 0, QR_SIZE - 7)

  for (let i = 8; i < QR_SIZE - 8; i += 1) {
    if (matrix[6][i] === null) matrix[6][i] = i % 2 === 0
    if (matrix[i][6] === null) matrix[i][6] = i % 2 === 0
  }
  for (let dy = -2; dy <= 2; dy += 1) {
    for (let dx = -2; dx <= 2; dx += 1) {
      matrix[30 + dy][30 + dx] = Math.max(Math.abs(dx), Math.abs(dy)) !== 1
    }
  }
  reserveFormat(matrix)

  const data = makeDataCodewords(value)
  const codewords = [...data, ...errorCorrection(data)]
  const stream = codewords.flatMap(byte => Array.from({ length: 8 }, (_, bit) => (byte >>> (7 - bit)) & 1))
  let bitIndex = 0
  let upward = true
  for (let right = QR_SIZE - 1; right >= 1; right -= 2) {
    if (right === 6) right -= 1
    for (let step = 0; step < QR_SIZE; step += 1) {
      const y = upward ? QR_SIZE - 1 - step : step
      for (let offset = 0; offset < 2; offset += 1) {
        const x = right - offset
        if (matrix[y][x] !== null) continue
        const rawBit = stream[bitIndex] ?? 0
        bitIndex += 1
        matrix[y][x] = ((x + y) % 2 === 0) ? rawBit === 0 : rawBit === 1
      }
    }
    upward = !upward
  }
  placeFormatBits(matrix, 0)
  return matrix
}
