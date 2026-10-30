import { getOne } from '../../lib.js';
import type { PrefectureId } from '../../prefecture/index.js';
import {
    comparePrefectureIds,
    isPrefectureId,
} from '../../prefecture/index.js';
import type { ShuElection } from './elections.js';
import type {
    ShuHireiBlock1994,
    ShuHireiBlockId1994,
    ShuHireiBlockName1994,
} from './hirei-block/1994-03-04.js';
import { shuHireiBlocks1994 } from './hirei-block/1994-03-04.js';
import type {
    ShuHireiBlock2027,
    ShuHireiBlockId2027,
    ShuHireiBlockName2027,
} from './hirei-block/2027.js';
import { shuHireiBlocks2027 } from './hirei-block/2027.js';
import { shuHireiBlockSeatCounts1994 } from './hirei-seats/1994-03-04.js';
import { shuHireiBlockSeatCounts2000 } from './hirei-seats/2000-02-09.js';
import { shuHireiBlockSeatCounts2002 } from './hirei-seats/2002-08-31.js';
import { shuHireiBlockSeatCounts2017 } from './hirei-seats/2017-07-16.js';
import { shuHireiBlockSeatCounts2022 } from './hirei-seats/2022-12-28.js';
import { shuHireiBlockSeatCounts2027 } from './hirei-seats/2027.js';
import { shuDistrictCounts1994 } from './senkyoku-seats/1994-03-04.js';
import { shuDistrictCounts2002 } from './senkyoku-seats/2002-08-31.js';
import { shuDistrictCounts2013 } from './senkyoku-seats/2013-07-28.js';
import { shuDistrictCounts2017 } from './senkyoku-seats/2017-07-16.js';
import { shuDistrictCounts2022 } from './senkyoku-seats/2022-12-28.js';

export type ShuHireiBlockId = ShuHireiBlockId1994 | ShuHireiBlockId2027;
export type ShuHireiBlockName = ShuHireiBlockName1994 | ShuHireiBlockName2027;
export type ShuHireiBlock = ShuHireiBlock1994 | ShuHireiBlock2027;

interface Enforced<T> {
    enforcedFrom: string;
    value: T;
}

const getEnforced = <T>(versions: readonly Enforced<T>[], date: string): T => {
    const version = versions.findLast(v => v.enforcedFrom <= date);
    if (!version) {
        throw new Error(`Date predates the current electoral system: ${date}`);
    }
    return version.value;
};

// TODO: 仮置き。施行日は令和7年国勢調査に基づく区割り改定法の施行日に合わせて別の法律で定めるとされ、未定。
// 前回 (2022年) と同じ日程なら、2027年6月に区割り審が改定案を勧告し、秋の臨時国会で成立する見込み。
const enforcedFrom2027 = '2027-12-31';

const shuHireiBlockVersions: readonly Enforced<readonly ShuHireiBlock[]>[] = [
    { enforcedFrom: '1994-03-04', value: shuHireiBlocks1994 },
    { enforcedFrom: enforcedFrom2027, value: shuHireiBlocks2027 },
];

const getShuHireiBlocks = (date?: string): readonly ShuHireiBlock[] =>
    date === undefined
        ? getOne(shuHireiBlockVersions.slice(-1), 'latest').value
        : getEnforced(shuHireiBlockVersions, date);

export const isShuHireiBlockId = (
    s: string,
    date?: string,
): s is ShuHireiBlockId => getShuHireiBlocks(date).some(b => b.id === s);

export const getShuHireiBlockName = (
    id: string,
    date?: string,
): ShuHireiBlockName =>
    getOne(
        getShuHireiBlocks(date).filter(b => b.id === id),
        id,
    ).name;

export const getShuHireiBlockId = (
    name: string,
    date?: string,
): ShuHireiBlockId =>
    getOne(
        getShuHireiBlocks(date).filter(b => b.name === name),
        name,
    ).id;

export const getShuHireiBlockPrefectures = (
    id: string,
    date?: string,
): readonly PrefectureId[] =>
    getOne(
        getShuHireiBlocks(date).filter(b => b.id === id),
        id,
    ).prefectures;

export const getShuHireiBlockForPrefecture = (
    prefectureId: string,
    date?: string,
): ShuHireiBlock =>
    getOne(
        getShuHireiBlocks(date).filter(b =>
            b.prefectures.some(p => p === prefectureId),
        ),
        prefectureId,
    );

const shuDistrictCountsVersions: readonly Enforced<
    ShuElection['districtCounts']
>[] = [
    { enforcedFrom: '1994-03-04', value: shuDistrictCounts1994 },
    { enforcedFrom: '2002-08-31', value: shuDistrictCounts2002 },
    { enforcedFrom: '2013-07-28', value: shuDistrictCounts2013 },
    { enforcedFrom: '2017-07-16', value: shuDistrictCounts2017 },
    { enforcedFrom: '2022-12-28', value: shuDistrictCounts2022 },
];

const shuHireiBlockSeatCountsVersions: readonly Enforced<
    ShuElection['hireiSeatCounts']
>[] = [
    { enforcedFrom: '1994-03-04', value: shuHireiBlockSeatCounts1994 },
    { enforcedFrom: '2000-02-09', value: shuHireiBlockSeatCounts2000 },
    { enforcedFrom: '2002-08-31', value: shuHireiBlockSeatCounts2002 },
    { enforcedFrom: '2017-07-16', value: shuHireiBlockSeatCounts2017 },
    { enforcedFrom: '2022-12-28', value: shuHireiBlockSeatCounts2022 },
    { enforcedFrom: enforcedFrom2027, value: shuHireiBlockSeatCounts2027 },
];

export const getShuDistrictCounts = (date: string) =>
    getEnforced(shuDistrictCountsVersions, date);

export const getShuHireiBlockSeatCounts = (date: string) =>
    getEnforced(shuHireiBlockSeatCountsVersions, date);

export type ShuDistrictId = `${PrefectureId}-${number}`;

interface ParsedShuDistrictId {
    prefectureId: PrefectureId;
    number: number;
}

const parseShuDistrictId = (id: string): ParsedShuDistrictId | null => {
    const [prefectureId, number, ...rest] = id.split('-');
    if (
        rest.length > 0 ||
        !isPrefectureId(prefectureId) ||
        !/^[1-9][0-9]*$/.test(number ?? '')
    ) {
        return null;
    }
    return { prefectureId, number: Number(number) };
};

export const isShuDistrictId = (
    s: string,
    date: string,
): s is ShuDistrictId => {
    const parsed = parseShuDistrictId(s);
    if (parsed === null) return false;
    return parsed.number <= getShuDistrictCounts(date)[parsed.prefectureId];
};

export const compareShuDistrictIds = (a: string, b: string): number => {
    const parsedA = parseShuDistrictId(a);
    const parsedB = parseShuDistrictId(b);
    if (parsedA === null) throw new Error(`Invalid shu district id: ${a}`);
    if (parsedB === null) throw new Error(`Invalid shu district id: ${b}`);
    return (
        comparePrefectureIds(parsedA.prefectureId, parsedB.prefectureId) ||
        parsedA.number - parsedB.number
    );
};

export type ShuHireiBlockIdWithPrefix = `hirei-${ShuHireiBlockId}`;

export type ShuDistrictOrHireiBlockId =
    | ShuDistrictId
    | ShuHireiBlockIdWithPrefix;

export const isShuHireiBlockIdWithPrefix = (
    s: string,
    date?: string,
): s is ShuHireiBlockIdWithPrefix =>
    s.startsWith('hirei-') && isShuHireiBlockId(s.slice('hirei-'.length), date);

export const toShuHireiBlockIdWithPrefix = (
    id: ShuHireiBlockId,
): ShuHireiBlockIdWithPrefix => `hirei-${id}`;

export const fromShuHireiBlockIdWithPrefix = (
    s: string,
    date?: string,
): ShuHireiBlockId => {
    if (!isShuHireiBlockIdWithPrefix(s, date)) {
        throw new Error(`Invalid prefixed shu hirei block id: ${s}`);
    }
    return s.slice('hirei-'.length) as ShuHireiBlockId;
};

export const compareShuDistrictOrHireiBlockIdsAt =
    (date?: string) =>
    (a: string, b: string): number => {
        const parsedA = parseShuDistrictId(a);
        const parsedB = parseShuDistrictId(b);
        if (parsedA !== null && parsedB !== null) {
            return (
                comparePrefectureIds(
                    parsedA.prefectureId,
                    parsedB.prefectureId,
                ) || parsedA.number - parsedB.number
            );
        }
        const hireiA = isShuHireiBlockIdWithPrefix(a, date);
        const hireiB = isShuHireiBlockIdWithPrefix(b, date);
        if (parsedA === null && !hireiA) {
            throw new Error(`Invalid shu district or hirei block id: ${a}`);
        }
        if (parsedB === null && !hireiB) {
            throw new Error(`Invalid shu district or hirei block id: ${b}`);
        }
        if (!hireiA) return -1;
        if (!hireiB) return 1;
        const blocks = getShuHireiBlocks(date);
        return (
            blocks.findIndex(
                bl => bl.id === fromShuHireiBlockIdWithPrefix(a, date),
            ) -
            blocks.findIndex(
                bl => bl.id === fromShuHireiBlockIdWithPrefix(b, date),
            )
        );
    };

export const compareShuDistrictOrHireiBlockIds = (
    a: string,
    b: string,
): number => compareShuDistrictOrHireiBlockIdsAt()(a, b);
