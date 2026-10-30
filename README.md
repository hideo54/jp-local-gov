# jp-local-gov

`pnpm install jp-local-gov`

## 機能一覧

### 都道府県

```ts
isPrefectureId('tokyo') // true

getPrefectureInfoById('osaka') // { id: 'osaka', name: '大阪府', shortName: '大阪', website: 'https://www.pref.osaka.lg.jp/', adjacentPrefectureIds: ['kyoto', 'hyogo', 'nara', 'wakayama'] }
getPrefectureInfoByName('大阪府') // { id: 'osaka', name: '大阪府', shortName: '大阪', website: 'https://www.pref.osaka.lg.jp/', adjacentPrefectureIds: ['kyoto', 'hyogo', 'nara', 'wakayama'] }
getPrefectureInfoByName('大阪')   // { id: 'osaka', name: '大阪府', shortName: '大阪', website: 'https://www.pref.osaka.lg.jp/', adjacentPrefectureIds: ['kyoto', 'hyogo', 'nara', 'wakayama'] }

prefectureIds // ['hokkaido', 'aomori', ..., 'okinawa'] (47件)

// comparePrefectureIds は sort の比較関数として使用 (北海道から沖縄の順)
['okinawa', 'tokyo', 'hokkaido'].sort(comparePrefectureIds) // ['hokkaido', 'tokyo', 'okinawa']
```

* `prefectureIds`: 全都道府県の ID 一覧 (北海道から沖縄の順)
* `prefectureInfos`: 全都道府県の情報一覧 (`prefectureIds` と同じ順)
* 型 `PrefectureId`: 各都道府県が定めるローマ字表記をもとに当ライブラリが定めた都道府県の ID (例: `'hokkaido'`, `'tokyo'`)

### 衆議院

各都道府県の、衆議院の小選挙区の数や、所属する比例代表ブロックとその定数などを扱います。数字は公職選挙法の改正により頻繁に変化するため、`date` 引数に `'YYYY-MM-DD'` 形式の文字列を渡す必要があり、指定した日付時点で選挙が行われた場合の結果を取得できます。

```ts
isShuHireiBlockId('kinki') // true

getShuHireiBlockName('kinki') // '近畿'
getShuHireiBlockId('近畿') // 'kinki'
getShuHireiBlockPrefectures('kinki') // ['shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama']
getShuHireiBlockForPrefecture('osaka') // { id: 'kinki', name: '近畿', prefectures: ['shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama'] }

// 比例ブロックの区割りも改正されることがあるため、date 引数を渡すとその時点の区割りで結果を返す (省略時は最新の区割り)
getShuHireiBlockForPrefecture('ehime', '2026-01-01').id // 'shikoku'
getShuHireiBlockForPrefecture('ehime', '2027-12-31').id // 'chugokushikoku'

getShuDistrictCounts('2026-01-01').tokyo // 30
getShuHireiBlockSeatCounts('2026-01-01').tokyo // 19
```

また、各小選挙区の ID を `{都道府県ID}-{区番号}` と取り決め、存在の確認や並び替えを行うことができます。

```ts
isShuDistrictId('tokyo-30', '2026-01-01') // true
isShuDistrictId('tokyo-30', '2021-10-31') // false (2022年の区割り改定で新設されたため)

// compareShuDistrictIds は sort の比較関数として使用
['tokyo-10', 'hokkaido-1', 'tokyo-2'].sort(compareShuDistrictIds) // ['hokkaido-1', 'tokyo-2', 'tokyo-10']
```

小選挙区と比例ブロックを1つの ID 空間で扱いたい場合のために、比例ブロック ID に `hirei-` を付けた形式もサポートしています。この形式なら、都道府県 ID や小選挙区 ID と衝突せずに混在させることができます。

```ts
toShuHireiBlockIdWithPrefix('kinki')        // 'hirei-kinki'
fromShuHireiBlockIdWithPrefix('hirei-kinki') // 'kinki'
isShuHireiBlockIdWithPrefix('hirei-kinki')   // true
isShuHireiBlockIdWithPrefix('kinki')         // false

// compareShuDistrictOrHireiBlockIds は sort の比較関数として使用
// (全小選挙区を都道府県順に並べ、その後ろに比例ブロックを公職選挙法 別表2 の順で並べる)
['hirei-kinki', 'tokyo-2', 'hirei-hokkaido', 'hokkaido-1'].sort(compareShuDistrictOrHireiBlockIds)
// ['hokkaido-1', 'tokyo-2', 'hirei-hokkaido', 'hirei-kinki']

// 特定の日付時点の区割りで並べる場合は compareShuDistrictOrHireiBlockIdsAt を使用
['hirei-shikoku', 'hirei-chugoku'].sort(compareShuDistrictOrHireiBlockIdsAt('2026-01-01'))
// ['hirei-chugoku', 'hirei-shikoku']
```

* `shuElections`: 現制度 (小選挙区比例代表並立制) で行われてきた衆議院議員総選挙の一覧
* `shuHireiBlocks1994 / 2027`: YYYY年に施行された改正公職選挙法による比例ブロックの一覧
* `shuHireiBlockIds1994 / 2027`: 同、比例ブロックの ID 一覧
* `shuDistrictCounts1994 / 2002 / 2013 / 2017 / 2022`: YYYY年に施行された改正公職選挙法による都道府県ごとの小選挙区の数
* `shuHireiBlockSeatCounts1994 / 2000 / 2002 / 2017 / 2022 / 2027`: YYYY年に施行された改正公職選挙法による比例ブロックごとの定数
* 型 `ShuDistrictId`: 当ライブラリが定めた小選挙区の ID (`` `${都道府県 ID}-${区の番号}` ``、例: `'tokyo-1'`)
* 型 `ShuHireiBlockId1994`: 当ライブラリが定めた、1994年施行の区割りによる比例ブロックの ID (`'hokkaido'`, `'tohoku'`, `'kitakanto'`, `'minamikanto'`, `'tokyo'`, `'hokurikushinetsu'`, `'tokai'`, `'kinki'`, `'chugoku'`, `'shikoku'`, `'kyushu'`)
* 型 `ShuHireiBlockId2027`: 同、2027年施行の区割りによる比例ブロックの ID (`'chugoku'` と `'shikoku'` が `'chugokushikoku'` に統合)
* 型 `ShuHireiBlockId`: `ShuHireiBlockId1994 | ShuHireiBlockId2027`
* 型 `ShuHireiBlockIdWithPrefix`: 比例ブロック ID に `hirei-` を付けた形式 (例: `'hirei-kinki'`)
* 型 `ShuDistrictOrHireiBlockId`: `ShuDistrictId | ShuHireiBlockIdWithPrefix` (例: `'tokyo-1'`, `'hirei-kinki'`)

### 参議院

<!-- 各都道府県の、衆議院の小選挙区の数や、所属する比例代表ブロックとその定数などを扱います。数字は公職選挙法の改正により頻繁に変化するため、date 引数に 'YYYY-MM-DD' 形式の文字列を渡す必要があり、指定した日付時点で選挙が行われた場合の結果を取得できます。 -->

参議院の各選挙区の定数などの情報を扱います。参議院の選挙区は概ね都道府県ベースですが、2015年に「合区」が導入されて以降は都道府県と一致しておらず、将来的にさらに合区が増える可能性があるため、`date` 引数に `'YYYY-MM-DD'` 形式の文字列を渡す必要があり、指定した日付時点で選挙が行われた場合の結果を取得できます。

```ts
// date は省略可能で、省略した場合は最新の制度 (現在は2015年施行のもの) を使う
isSanDistrictId('tottori-shimane') // true
isSanDistrictId('tottori') // false (2015年の合区により単独の選挙区ではなくなったため)
getSanDistrictName('tottori-shimane') // '鳥取県・島根県'
getSanDistrictSeats('tokyo') // 6

isSanDistrictId('tottori-shimane', '2025-07-01') // true
getSanDistrictName('tottori-shimane', '2025-07-01') // '鳥取県・島根県'
getSanDistrictSeats('tokyo', '2025-07-01') // 6

// compareSanDistrictIds は sort の比較関数として使用
['okinawa', 'hokkaido', 'tokyo'].sort(compareSanDistrictIds) // ['hokkaido', 'tokyo', 'okinawa']

// 日付を指定したい場合は compareSanDistrictIdsAt を使う
['okinawa', 'hokkaido', 'tokyo'].sort(compareSanDistrictIdsAt('2025-07-01')) // ['hokkaido', 'tokyo', 'okinawa']
```

* `sanDistricts2015`: 2015年に施行された改正公職選挙法による選挙区の一覧
* 型 `SanDistrictId2015`: 当ライブラリが定めた選挙区の ID (基本的に上述の都道府県 ID であり、合区の場合は日本産業規格で定められた順でハイフンで繋げたもの)
* 型 `SanDistrictId`: 最新の制度における選挙区の ID (現在は `SanDistrictId2015` と同一)

### 全国地方公共団体コード

総務省が定めている「[全国地方公共団体コード](https://www.soumu.go.jp/denshijiti/code.html)」のための機能群です。JIS X 0401 で定められている2桁の都道府県コード、JIS X 0402 で定められている3桁の市区町村コードと、検査数字1桁から成ります。

```ts
calculateCheckDigit('27000') // 8
hasValidCheckDigit('270008') // true

findByCode('270008') // { type: 'prefecture', code: '270008', prefectureName: '大阪府', prefectureRuby: 'おおさかふ' }
findByCode('271004') // { type: 'municipality', code: '271004', prefectureName: '大阪府', municipalityName: '大阪市', municipalityRuby: 'おおさかし' }
findByCode('271021') // { type: 'designated-city-ward', code: '271021', prefectureName: '大阪府', municipalityName: '大阪市', cityName: '大阪市都島区', cityRuby: 'おおさかしみやこじまく' }
findByCode('27000')  // 検査数字なしの5桁でも可

searchByName('大阪府')                                // [{ type: 'prefecture', ... }]
searchByName('府中市')                                // 東京都・広島県の2件
searchByName('府中市', { prefectureName: '東京都' }) // 1件に絞り込み
searchByName('大阪', { partial: true })               // 部分一致
```

* `calculateCheckDigit(code)`: 5桁のコードから検査数字を計算します
* `hasValidCheckDigit(code)`: 6桁のコードの検査数字が正しいか検証します
* `findByCode(code, options?)`: 5桁または6桁のコードからエントリを返します。存在しない場合は `undefined`
* `searchByName(name, options?)`: 名前 (漢字またはひらがなのルビ) でエントリを検索します
  * `prefectureName`: 都道府県名で絞り込み
  * `partial`: `true` にすると部分一致検索
  * `excludeDesignatedCityWards` / `excludeMunicipalities` / `excludePrefectures`: 対象種別の除外
  * `excludeUnadministered`: `true` にすると日本の施政が及んでいない自治体 (北方領土の6村) を除外
* 型 `Prefecture` / `Municipality` / `DesignatedCityWard`: 各エントリの型

#### 利用データ

- 2024年 (令和6年) 1月1日更新 (000925835)

これ以前のデータには現時点で対応していません。

### 人口

令和2年 (2020年) 国勢調査による、日本人人口 (外国人を含まない) を扱います。キーは上述の全国地方公共団体コード (検査数字付き6桁) です。

```ts
japanesePopulationByMunicipality2020['271004'] // 2550968 (大阪市)
japanesePopulationByMunicipality2020['270008'] // 8411856 (大阪府)
japanesePopulationByMunicipality2020['000001'] // 121541155 (全国)
japanesePopulationByMunicipality2020[code + calculateCheckDigit(code)] // 5桁のコードから引く場合
```

* `japanesePopulationByMunicipality2020`: 全国・都道府県・市区町村・政令指定都市の区ごとの日本人人口
  * 2020年10月1日時点の区域・コードに基づくため、2024年に再編された浜松市の区は旧区のコードで収録
  * 東京都の特別区部全体 (`131008`) を含む
  * 北方領土の6村は含まない

### 地域メッシュコード

JIS X 0410 で定められている「地域メッシュコード」のための機能群です。業界でみられる様々な非標準拡張にも対応しています。

#### `coordinateToMeshCode(coordinate, resolution): string`

座標をメッシュコードに変換します。

第1引数には座標を [緯度, 経度] もしくは [経度, 緯度] の形式で与えます。

座標の緯度経度をどの順番で指定するかは大きなサービス間でもはっきりと統一されていません。ISO 6709 では [緯度, 経度] の順と定義されており、Google Maps や JIS X 0410 など、この順番を遵守しているものがやや多い印象ですが、たとえば GeoJSON ([RFC 7841](https://datatracker.ietf.org/doc/html/rfc7946)) では [経度, 緯度] の順で座標を記述します。「地域メッシュコード」は日本国土のみ (北緯24 - 46度、東経122 - 149度範囲) を対象としているため、幸い順番の推測が可能ですから、このライブラリは両方の順番に対応しています。

第2引数には所望のメッシュ種類を指定します。

| 引数 | JIS X 0410 での定義 | 1辺のおおよその距離 | よく使われている名称 | 使用されている箇所の例 |
| --- | --- | --- | --- | --- |
| `JIS-1`, `1`, `80km` | 「基準地域メッシュコード」のはじめ4桁の「第1次地域区画を示す数字」 | 80 km | 1次メッシュコード | 国勢調査 |
| `JIS-2`, `JIS-3-x10`, `2`, `10km` | 「基準地域メッシュコード」のはじめ6桁の「第2次地域区画を示す数字」、あるいは「統合地域メッシュコード」の「10倍地域メッシュコード」 | 10 km | 2次メッシュコード | 国勢調査 |
| `JIS-3-x5`, `5km` | 「統合地域メッシュコード」の「5倍地域メッシュコード」 | 5 km | | |
| `JIS-3-x2`, `2km` | 「統合地域メッシュコード」の「2倍地域メッシュコード」 | 2 km | | |
| `JIS-3`, `3`, `1km` | 「基準地域メッシュコード」 (「第3次地域区画を示す数字」) | 1 km | 3次メッシュコード | 国勢調査 |
| `JIS-3-1/2`, `4`, `500m` | 「分割地域メッシュコード」の「2分の1地域メッシュコード」 | 500 m | 4次メッシュコード | 国勢調査 |
| `JIS-3-1/4`, `5`, `250m` | 「分割地域メッシュコード」の「4分の1地域メッシュコード」 | 250 m | 5次メッシュコード | 国勢調査 |
| `JIS-3-1/8`, `125m` | 「分割地域メッシュコード」の「8分の1地域メッシュコード」 | 125 m | | |
| `100m` | なし | 100 m | | [国土数値情報「土地利用細分メッシュデータ」](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-L03-b.html) |
