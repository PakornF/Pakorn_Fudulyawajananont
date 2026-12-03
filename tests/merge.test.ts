import { merge } from "../src/merge";

describe('merge', () => {
  it('merges three collections into ascending order', () => {
    expect(merge([0, 3, 5, 9], [1, 2, 8, 10], [11, 7, 4, 0])).toEqual([0, 0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
  });

  it('returns an empty array when all inputs are empty', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it('handles some empty collections', () => {
    expect(merge([], [1, 4], [])).toEqual([1, 4]);
    expect(merge([], [], [5, 3, 0])).toEqual([0, 3, 5]);
    expect(merge([2, 6], [], [7, 1])).toEqual([1, 2, 6, 7]);
  });

  it('keeps duplicates', () => {
    expect(merge([0, 2, 2], [2, 3], [3, 2, 0])).toEqual([0, 0, 2, 2, 2, 2, 3, 3]);
  });

  it('handles collections of different lengths', () => {
    expect(merge([0], [1, 2, 3, 4, 5], [100, 50])).toEqual([0, 1, 2, 3, 4, 5, 50, 100]);
  });

  it('handles single-element collections', () => {
    expect(merge([5], [0], [3])).toEqual([0, 3, 5]);
  });

  it('does not modify the input arrays', () => {
    const a = [0, 4], b = [1, 5], c = [6, 2];
    merge(a, b, c);
    expect(a).toEqual([0, 4]);
    expect(b).toEqual([1, 5]);
    expect(c).toEqual([6, 2]);
  });

  it('does not call any sort function', () => {
    const sortSpy = jest.spyOn(Array.prototype, 'sort');
    merge([0, 3], [1, 4], [5, 2]);
    expect(sortSpy).not.toHaveBeenCalled();
    sortSpy.mockRestore();
  });

  it('is correct on random inputs', () => {
    const ascending = (n: number): number[] => {
        const arr: number[] = [];
        let v = 0;
        for (let x = 0; x < n; x++)
        {
            v += Math.floor(Math.random() * 5);     // non-decreasing, starts at 0
            arr.push(v);
        }
        return arr;
    };

    const descending = (n: number): number[] => {
        const asc = ascending(n);
        const desc: number[] = [];

        for (let x = asc.length - 1; x >= 0; x--)
        {
            desc.push(asc[x]);
        }

        return desc;
    };

    const counts = (arr: number[]) => {
        const m = new Map<number, number>();
        for (const v of arr)
        {
            m.set(v, (m.get(v) ?? 0) + 1);
        }
        return m;
    };

    for (let run = 0; run < 200; run++)
    {
        const c1 = ascending(Math.floor(Math.random() * 20));
        const c2 = ascending(Math.floor(Math.random() * 20));
        const c3 = descending(Math.floor(Math.random() * 20));
        const result = merge(c1, c2, c3);

        expect(result.length).toBe(c1.length + c2.length + c3.length);
        for (let x = 1; x < result.length; x++)
        {
            expect(result[x - 1]).toBeLessThanOrEqual(result[x]);
        }
        expect(counts(result)).toEqual(counts([...c1, ...c2, ...c3]));
    }
  });
})