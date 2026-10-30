import type { ShuHireiBlockId1994 } from '../hirei-block/1994-03-04.js';

export const shuHireiBlockSeatCounts2002: {
    [key in ShuHireiBlockId1994]: number;
} = {
    hokkaido: 8,
    tohoku: 14,
    kitakanto: 20,
    minamikanto: 22, // 1増
    tokyo: 17,
    hokurikushinetsu: 11,
    tokai: 21,
    kinki: 29, // 1減
    chugoku: 11,
    shikoku: 6,
    kyushu: 21,
};
