import type { PrefectureId } from '../../../prefecture/index.js';

export const shuHireiBlockIds2027 = [
    'hokkaido',
    'tohoku',
    'kitakanto',
    'minamikanto',
    'tokyo',
    'hokurikushinetsu',
    'tokai',
    'kinki',
    'chugokushikoku',
    'kyushu',
] as const;

export type ShuHireiBlockId2027 = (typeof shuHireiBlockIds2027)[number];

export type ShuHireiBlockName2027 =
    | '北海道'
    | '東北'
    | '北関東'
    | '南関東'
    | '東京'
    | '北陸信越'
    | '東海'
    | '近畿'
    | '中国四国'
    | '九州';

export interface ShuHireiBlock2027 {
    id: ShuHireiBlockId2027;
    name: ShuHireiBlockName2027;
    prefectures: readonly PrefectureId[];
}

// 公職選挙法 別表2 に拠る。
export const shuHireiBlocks2027: readonly ShuHireiBlock2027[] = [
    { id: 'hokkaido', name: '北海道', prefectures: ['hokkaido'] },
    {
        id: 'tohoku',
        name: '東北',
        prefectures: [
            'aomori',
            'iwate',
            'miyagi',
            'akita',
            'yamagata',
            'fukushima',
        ],
    },
    {
        id: 'kitakanto',
        name: '北関東',
        prefectures: ['ibaraki', 'tochigi', 'gunma', 'saitama'],
    },
    {
        id: 'minamikanto',
        name: '南関東',
        prefectures: ['chiba', 'kanagawa', 'yamanashi'],
    },
    { id: 'tokyo', name: '東京', prefectures: ['tokyo'] },
    {
        id: 'hokurikushinetsu',
        name: '北陸信越',
        prefectures: ['niigata', 'toyama', 'ishikawa', 'fukui', 'nagano'],
    },
    {
        id: 'tokai',
        name: '東海',
        prefectures: ['gifu', 'shizuoka', 'aichi', 'mie'],
    },
    {
        id: 'kinki',
        name: '近畿',
        prefectures: ['shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama'],
    },
    {
        id: 'chugokushikoku',
        name: '中国四国',
        prefectures: [
            'tottori',
            'shimane',
            'okayama',
            'hiroshima',
            'yamaguchi',
            'tokushima',
            'kagawa',
            'ehime',
            'kochi',
        ],
    },
    {
        id: 'kyushu',
        name: '九州',
        prefectures: [
            'fukuoka',
            'saga',
            'nagasaki',
            'kumamoto',
            'oita',
            'miyazaki',
            'kagoshima',
            'okinawa',
        ],
    },
];
