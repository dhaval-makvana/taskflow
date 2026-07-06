import { useMemo } from "react";

export function getWindowedListState(
  itemCount: number,
  itemHeight: number,
  containerHeight: number,
  scrollTop: number,
  overscan = 2,
) {
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const visibleCount = Math.ceil(containerHeight / itemHeight) + overscan * 2;
  const endIndex = Math.min(itemCount, startIndex + visibleCount);

  return {
    startIndex,
    endIndex,
    offsetTop: startIndex * itemHeight,
    offsetBottom: Math.max(0, (itemCount - endIndex) * itemHeight),
  };
}

export function useWindowedList<T>({
  items,
  itemHeight,
  containerHeight,
  scrollTop,
  overscan = 2,
}: {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  scrollTop: number;
  overscan?: number;
}) {
  return useMemo(() => {
    const state = getWindowedListState(
      items.length,
      itemHeight,
      containerHeight,
      scrollTop,
      overscan,
    );

    return {
      ...state,
      visibleItems: items.slice(state.startIndex, state.endIndex),
    };
  }, [containerHeight, itemHeight, items, overscan, scrollTop]);
}
