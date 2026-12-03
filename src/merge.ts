export function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[],
): number[] {
    const total = collection_1.length + collection_2.length + collection_3.length;
    const result: number[] = new Array(total);

    let i = 0       // front to back
    let j = 0       // front to back
    let k = collection_3.length - 1;    // back to front

    for (let out = 0; out < total; out++){
        const hasA = i < collection_1.length;
        const hasB = j < collection_2.length;
        const hasC = k >= 0;

        if (hasA && (!hasB || collection_1[i] <= collection_2[j]) && (!hasC || collection_1[i] <= collection_3[k]))
        {
            result[out] = collection_1[i++];
        }
        else if ((hasB && (!hasC || collection_2[j] <= collection_3[k])))
        {
            result[out] = collection_2[j++];
        }
        else
        {
            result[out] = collection_3[k--];
        }
    }
    return result;
}