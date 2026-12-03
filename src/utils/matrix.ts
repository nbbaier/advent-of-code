function width<T>(matrix: readonly (readonly T[])[]): number {
  const cols = matrix[0]?.length ?? 0;
  if (matrix.some((row) => row.length !== cols)) {
    throw new Error("Matrix rows must have equal lengths");
  }
  return cols;
}

export function transpose<T>(matrix: readonly (readonly T[])[]): T[][] {
  return Array.from({ length: width(matrix) }, (_, col) =>
    matrix.map((row) => row[col])
  );
}

export function flipHorizontal<T>(matrix: readonly (readonly T[])[]): T[][] {
  width(matrix);
  return matrix.map((row) => [...row].reverse());
}

export function flipVertical<T>(matrix: readonly (readonly T[])[]): T[][] {
  width(matrix);
  return [...matrix].reverse().map((row) => [...row]);
}

export function rotateClockwise<T>(matrix: readonly (readonly T[])[]): T[][] {
  return flipHorizontal(transpose(matrix));
}

export function rotateCounterClockwise<T>(
  matrix: readonly (readonly T[])[]
): T[][] {
  return flipVertical(transpose(matrix));
}
