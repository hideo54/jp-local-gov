import type { ShuHireiBlockId1994 } from '../hirei-block/1994-03-04.js';

export const shuHireiBlockSeatCounts2022: {
    [key in ShuHireiBlockId1994]: number;
} = {
    hokkaido: 8,
    tohoku: 12, // 1減
    kitakanto: 19,
    minamikanto: 23, // 1増
    tokyo: 19, // 2増
    hokurikushinetsu: 10, // 1減
    tokai: 21,
    kinki: 28,
    chugoku: 10, // 1減
    shikoku: 6,
    kyushu: 20,
};
