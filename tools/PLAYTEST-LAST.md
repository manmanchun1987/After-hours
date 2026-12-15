# Fake-AI auto-playtest

- When: **2026-12-15 08:03:52 HKT**
- Seed: `42`
- Engines: IntentEngine `colloq-mix-20261205` · GuidePolicy `plain-step-20261205` · GuideLines `plain-step-20261205`
- Result: **409 PASS** / **0 FAIL** / 409 turns · human-avg **100** · warn-turns 0

## Fail reasons

_none_

## Nodes with systematic fails

_none_

## Per-scene turns

### alex / `n0` — 走廊 23:44

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | success | "開門啦" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | success | "我入去先" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | success | "推門入去" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | success | "等等" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "等陣" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "停低先" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | wait_soft | "未準備好" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | enter_soft | "開個門先" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | unclear | "嗯" | `unclear` | hint | 100 | "嗯，你想推門入去，定停低等等？" |
| PASS | unclear | "……" | `unclear` | pressure | 100 | "你淨係打咗標點，你想推門入去，定停低等等？" |
| PASS | nonsense | "哈哈" | `unclear` | callout | 100 | "你笑咩啫，你想推門入去，定停低等等？" |
| PASS | nonsense | "asdf" | `unclear` | callout | 100 | "我未睇明你打乜，你想推門入去，定停低等等？" |
| PASS | nonsense | "kkkk" | `unclear` | callout | 100 | "你打嘅嘢我睇唔清，你想推門入去，定停低等等？" |
| PASS | off_topic | "今日天氣點" | `off_topic` (want `off_topic`) | callout | 100 | "你講開第二樣喇，你想推門入去，定停低等等？" |
| PASS | off_topic | "食咗飯未" | `off_topic` (want `off_topic`) | callout | 100 | "你講咗另一樣，你想推門入去，定停低等等？" |
| PASS | mixed | "想入又未敢停低認位先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想推門入去，定停低等等？" |
| PASS | empty | "" | `unclear` | callout | 100 | "你未打字喎，你想推門入去，定停低等等？" |
| PASS | emoji | "😂" | `unclear` | callout | 100 | "你淨係貼咗個表情，你想推門入去，定停低等等？" |
| PASS | emoji | "😂😂" | `unclear` | callout | 100 | "個表情我見到，你想推門入去，定停低等等？" |
| PASS | kaomoji | "(^_^)" | `unclear` | callout | 100 | "你淨係打咗符號，你想推門入去，定停低等等？" |
| PASS | punct | "？？？" | `unclear` | callout | 100 | "你打咗一串點，你想推門入去，定停低等等？" |
| PASS | laugh | "哈哈哈哈" | `unclear` | callout | 100 | "你笑咗，但未講，你想推門入去，定停低等等？" |
| PASS | keyboard | "asdfjkl;" | `unclear` | callout | 100 | "咁，我未睇明你打乜，你想推門入去，定停低等等？" |
| PASS | vague | "隨便啦" | `unclear` | callout | 100 | "你咁講，你未講到你想點，你想推門入去，定停低等等？" |
| PASS | vague | "都可以" | `unclear` | callout | 100 | "你未講到你想點喎，你想推門入去，定停低等等？" |
| PASS | half | "我想" | `unclear` | callout | 100 | "你句嘢未講完喎，你想推門入去，定停低等等？" |
| PASS | half | "或者我" | `unclear` | callout | 100 | "你講到一半啫，你想推門入去，定停低等等？" |
| PASS | mixed | "我想入去又想停低" | `mixed` (want `mixed`) | callout | 100 | "你兩樣都想，你想推門入去，定停低等等？" |
| PASS | mixed | "我應撐但等陣先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想推門入去，定停低等等？" |
| PASS | mixed | "天氣好熱但我又想入去" | `mixed` (want `mixed`) | callout | 100 | "你兩樣一齊講，你想推門入去，定停低等等？" |
| PASS | mixed | "我應承又想走" | `mixed` (want `mixed`) | callout | 100 | "你一句入面有兩樣，你想推門入去，定停低等等？" |
| PASS | mixed | "let me in但wait等陣" | `mixed` (want `mixed`) | callout | 100 | "你同時講咗兩樣嘢，你想推門入去，定停低等等？" |
| PASS | colloq | "唔該你開門俾我入去啦" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | colloq | "應撐" | `agree` (want `agree`) | hint | 100 | "你話好，你想推門入去，定停低等等？" |
| PASS | ask_want | "你想點啊" | `ask_want` (want `ask_want`) | pressure | 100 | "你問我點做，你想推門入去，定停低等等？" |

### alex / `n1` — 週五 23:47

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | success | "等等" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "等陣" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "停低先" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "好呀" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "得啦繼續" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "我應承" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "你想我點" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我應該點做" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | wait_soft | "未準備好" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | enter_soft | "開個門先" | `enter_door` (want `enter_door`) | hint | 100 | "你想入去，你想應承聽，定問清楚，定停低？" |
| PASS | unclear | "嗯" | `unclear` | pressure | 100 | "嗯，你想應承聽，定問清楚，定停低？" |
| PASS | unclear | "……" | `unclear` | callout | 100 | "你淨係打咗標點，你想應承聽，定問清楚，定停低？" |
| PASS | nonsense | "哈哈" | `unclear` | callout | 100 | "你笑咩啫，你想應承聽，定問清楚，定停低？" |
| PASS | nonsense | "asdf" | `unclear` | callout | 100 | "我未睇明你打乜，你想應承聽，定問清楚，定停低？" |
| PASS | nonsense | "kkkk" | `unclear` | callout | 100 | "你打嘅嘢我睇唔清，你想應承聽，定問清楚，定停低？" |
| PASS | off_topic | "今日天氣點" | `off_topic` (want `off_topic`) | callout | 100 | "你講開第二樣喇，你想應承聽，定問清楚，定停低？" |
| PASS | off_topic | "食咗飯未" | `off_topic` (want `off_topic`) | callout | 100 | "你講咗另一樣，你想應承聽，定問清楚，定停低？" |
| PASS | mixed | "想入又未敢停低認位先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想應承聽，定問清楚，定停低？" |
| PASS | empty | "" | `unclear` | callout | 100 | "你未打字喎，你想應承聽，定問清楚，定停低？" |
| PASS | emoji | "😂" | `unclear` | callout | 100 | "你淨係貼咗個表情，你想應承聽，定問清楚，定停低？" |
| PASS | emoji | "😂😂" | `unclear` | callout | 100 | "個表情我見到，你想應承聽，定問清楚，定停低？" |
| PASS | kaomoji | "(^_^)" | `unclear` | callout | 100 | "你淨係打咗符號，你想應承聽，定問清楚，定停低？" |
| PASS | punct | "？？？" | `unclear` | callout | 100 | "你打咗一串點，你想應承聽，定問清楚，定停低？" |
| PASS | laugh | "哈哈哈哈" | `unclear` | callout | 100 | "你笑咗，但未講，你想應承聽，定問清楚，定停低？" |
| PASS | keyboard | "asdfjkl;" | `unclear` | callout | 100 | "咁，我未睇明你打乜，你想應承聽，定問清楚，定停低？" |
| PASS | vague | "隨便啦" | `unclear` | callout | 100 | "你咁講，你未講到你想點，你想應承聽，定問清楚，定停低？" |
| PASS | vague | "都可以" | `unclear` | callout | 100 | "你未講到你想點喎，你想應承聽，定問清楚，定停低？" |
| PASS | half | "我想" | `unclear` | callout | 100 | "你句嘢未講完喎，你想應承聽，定問清楚，定停低？" |
| PASS | half | "或者我" | `unclear` | callout | 100 | "你講到一半啫，你想應承聽，定問清楚，定停低？" |
| PASS | mixed | "我想入去又想停低" | `mixed` (want `mixed`) | callout | 100 | "你兩樣都想，你想應承聽，定問清楚，定停低？" |
| PASS | mixed | "我應撐但等陣先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想應承聽，定問清楚，定停低？" |
| PASS | mixed | "天氣好熱但我又想入去" | `mixed` (want `mixed`) | callout | 100 | "你兩樣一齊講，你想應承聽，定問清楚，定停低？" |
| PASS | mixed | "我應承又想走" | `mixed` (want `mixed`) | callout | 100 | "你一句入面有兩樣，你想應承聽，定問清楚，定停低？" |
| PASS | mixed | "let me in但wait等陣" | `mixed` (want `mixed`) | callout | 100 | "你同時講咗兩樣嘢，你想應承聽，定問清楚，定停低？" |
| PASS | colloq | "唔該你開門俾我入去啦" | `enter_door` (want `enter_door`) | callout | 100 | "你想入去，你想應承聽，定問清楚，定停低？" |
| PASS | colloq | "應撐" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | ask_want | "你想點啊" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |

### alex / `n2a` — 配合

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | success | "好呀" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "得啦繼續" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "我應承" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "你想我點" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我應該點做" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我企近啲" | `flirt` (want `flirt`) | close | 100 | _(advance)_ |
| PASS | success | "俾我靠近" | `flirt` (want `flirt`) | close | 100 | _(advance)_ |
| PASS | wait_soft | "未準備好" | `wait` (want `wait`) | hint | 100 | "你想等陣，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | enter_soft | "開個門先" | `enter_door` (want `enter_door`) | pressure | 100 | "你想入去，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | unclear | "嗯" | `unclear` | callout | 100 | "嗯，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | unclear | "……" | `unclear` | callout | 100 | "你淨係打咗標點，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | nonsense | "哈哈" | `unclear` | callout | 100 | "你笑咩啫，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | nonsense | "asdf" | `unclear` | callout | 100 | "我未睇明你打乜，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | nonsense | "kkkk" | `unclear` | callout | 100 | "你打嘅嘢我睇唔清，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | off_topic | "今日天氣點" | `off_topic` (want `off_topic`) | callout | 100 | "你講開第二樣喇，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | off_topic | "食咗飯未" | `off_topic` (want `off_topic`) | callout | 100 | "你講咗另一樣，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | mixed | "想入又未敢停低認位先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | empty | "" | `unclear` | callout | 100 | "你未打字喎，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | emoji | "😂" | `unclear` | callout | 100 | "你淨係貼咗個表情，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | emoji | "😂😂" | `unclear` | callout | 100 | "個表情我見到，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | kaomoji | "(^_^)" | `unclear` | callout | 100 | "你淨係打咗符號，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | punct | "？？？" | `unclear` | callout | 100 | "你打咗一串點，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | laugh | "哈哈哈哈" | `unclear` | callout | 100 | "你笑咗，但未講，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | keyboard | "asdfjkl;" | `unclear` | callout | 100 | "咁，我未睇明你打乜，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | vague | "隨便啦" | `unclear` | callout | 100 | "你咁講，你未講到你想點，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | vague | "都可以" | `unclear` | callout | 100 | "你未講到你想點喎，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | half | "我想" | `unclear` | callout | 100 | "你句嘢未講完喎，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | half | "或者我" | `unclear` | callout | 100 | "你講到一半啫，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | mixed | "我想入去又想停低" | `mixed` (want `mixed`) | callout | 100 | "你兩樣都想，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | mixed | "我應撐但等陣先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | mixed | "天氣好熱但我又想入去" | `mixed` (want `mixed`) | callout | 100 | "你兩樣一齊講，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | mixed | "我應承又想走" | `mixed` (want `mixed`) | callout | 100 | "你一句入面有兩樣，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | mixed | "let me in但wait等陣" | `mixed` (want `mixed`) | callout | 100 | "你同時講咗兩樣嘢，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | colloq | "唔該你開門俾我入去啦" | `enter_door` (want `enter_door`) | callout | 100 | "你想入去，你想應承繼續改，定問清楚，定坐近啲？" |
| PASS | colloq | "應撐" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | ask_want | "你想點啊" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |

### morgan / `m1` — 酒廊 21:10

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | success | "好呀" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "得啦繼續" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "我應承" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "你想我點" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我應該點做" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "點解要我留" | `challenge` (want `challenge`) | close | 100 | _(advance)_ |
| PASS | success | "我頂真問" | `challenge` (want `challenge`) | close | 100 | _(advance)_ |
| PASS | success | "我企近啲" | `flirt` (want `flirt`) | close | 100 | _(advance)_ |
| PASS | success | "俾我靠近" | `flirt` (want `flirt`) | close | 100 | _(advance)_ |
| PASS | wait_soft | "未準備好" | `wait` (want `wait`) | hint | 100 | "你想等陣，你想應承傾，定再近，定問清楚？" |
| PASS | enter_soft | "開個門先" | `enter_door` (want `enter_door`) | pressure | 100 | "你想入去，你想應承傾，定再近，定問清楚？" |
| PASS | unclear | "嗯" | `unclear` | callout | 100 | "嗯，你想應承傾，定再近，定問清楚？" |
| PASS | unclear | "……" | `unclear` | callout | 100 | "你淨係打咗標點，你想應承傾，定再近，定問清楚？" |
| PASS | nonsense | "哈哈" | `unclear` | callout | 100 | "你笑咩，你想應承傾，定再近，定問清楚？" |
| PASS | nonsense | "asdf" | `unclear` | callout | 100 | "我未睇明你打乜，你想應承傾，定再近，定問清楚？" |
| PASS | nonsense | "kkkk" | `unclear` | callout | 100 | "你打嘅嘢我睇唔清，你想應承傾，定再近，定問清楚？" |
| PASS | off_topic | "今日天氣點" | `off_topic` (want `off_topic`) | callout | 100 | "你講開第二樣，你想應承傾，定再近，定問清楚？" |
| PASS | off_topic | "食咗飯未" | `off_topic` (want `off_topic`) | callout | 100 | "你講咗另一樣，你想應承傾，定再近，定問清楚？" |
| PASS | mixed | "想入又未敢停低認位先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想應承傾，定再近，定問清楚？" |
| PASS | empty | "" | `unclear` | callout | 100 | "你未打字，你想應承傾，定再近，定問清楚？" |
| PASS | emoji | "😂" | `unclear` | callout | 100 | "你淨係貼咗個表情，你想應承傾，定再近，定問清楚？" |
| PASS | emoji | "😂😂" | `unclear` | callout | 100 | "表情我見到，你想應承傾，定再近，定問清楚？" |
| PASS | kaomoji | "(^_^)" | `unclear` | callout | 100 | "你淨係打咗符號，你想應承傾，定再近，定問清楚？" |
| PASS | punct | "？？？" | `unclear` | callout | 100 | "你打咗一串點，你想應承傾，定再近，定問清楚？" |
| PASS | laugh | "哈哈哈哈" | `unclear` | callout | 100 | "你笑咗，但未講，你想應承傾，定再近，定問清楚？" |
| PASS | keyboard | "asdfjkl;" | `unclear` | callout | 100 | "咁，我未睇明你打乜，你想應承傾，定再近，定問清楚？" |
| PASS | vague | "隨便啦" | `unclear` | callout | 100 | "你咁講，你未講到你想點，你想應承傾，定再近，定問清楚？" |
| PASS | vague | "都可以" | `unclear` | callout | 100 | "你未講到你想點喎，你想應承傾，定再近，定問清楚？" |
| PASS | half | "我想" | `unclear` | callout | 100 | "你句嘢未講完，你想應承傾，定再近，定問清楚？" |
| PASS | half | "或者我" | `unclear` | callout | 100 | "你講到一半，你想應承傾，定再近，定問清楚？" |
| PASS | mixed | "我想入去又想停低" | `mixed` (want `mixed`) | callout | 100 | "你兩樣都想，你想應承傾，定再近，定問清楚？" |
| PASS | mixed | "我應撐但等陣先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想應承傾，定再近，定問清楚？" |
| PASS | mixed | "天氣好熱但我又想入去" | `mixed` (want `mixed`) | callout | 100 | "你兩樣一齊講，你想應承傾，定再近，定問清楚？" |
| PASS | mixed | "我應承又想走" | `mixed` (want `mixed`) | callout | 100 | "你一句入面有兩樣，你想應承傾，定再近，定問清楚？" |
| PASS | mixed | "let me in但wait等陣" | `mixed` (want `mixed`) | callout | 100 | "你同時講咗兩樣嘢，你想應承傾，定再近，定問清楚？" |
| PASS | colloq | "唔該你開門俾我入去啦" | `enter_door` (want `enter_door`) | callout | 100 | "你想入去，你想應承傾，定再近，定問清楚？" |
| PASS | colloq | "應撐" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | ask_want | "你想點啊" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |

### morgan / `m3` — 房間卡

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | success | "等等" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "等陣" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "停低先" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "好呀" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "得啦繼續" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "我應承" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "你想我點" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我應該點做" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我企近啲" | `flirt` (want `flirt`) | close | 100 | _(advance)_ |
| PASS | success | "俾我靠近" | `flirt` (want `flirt`) | close | 100 | _(advance)_ |
| PASS | wait_soft | "未準備好" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | enter_soft | "開個門先" | `enter_door` (want `enter_door`) | hint | 100 | "你想入去，你想應承睇卡，定問清楚，定再近？" |
| PASS | unclear | "嗯" | `unclear` | pressure | 100 | "嗯，你想應承睇卡，定問清楚，定再近？" |
| PASS | unclear | "……" | `unclear` | callout | 100 | "你淨係打咗標點，你想應承睇卡，定問清楚，定再近？" |
| PASS | nonsense | "哈哈" | `unclear` | callout | 100 | "你笑咩，你想應承睇卡，定問清楚，定再近？" |
| PASS | nonsense | "asdf" | `unclear` | callout | 100 | "我未睇明你打乜，你想應承睇卡，定問清楚，定再近？" |
| PASS | nonsense | "kkkk" | `unclear` | callout | 100 | "你打嘅嘢我睇唔清，你想應承睇卡，定問清楚，定再近？" |
| PASS | off_topic | "今日天氣點" | `off_topic` (want `off_topic`) | callout | 100 | "你講開第二樣，你想應承睇卡，定問清楚，定再近？" |
| PASS | off_topic | "食咗飯未" | `off_topic` (want `off_topic`) | callout | 100 | "你講咗另一樣，你想應承睇卡，定問清楚，定再近？" |
| PASS | mixed | "想入又未敢停低認位先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想應承睇卡，定問清楚，定再近？" |
| PASS | empty | "" | `unclear` | callout | 100 | "你未打字，你想應承睇卡，定問清楚，定再近？" |
| PASS | emoji | "😂" | `unclear` | callout | 100 | "你淨係貼咗個表情，你想應承睇卡，定問清楚，定再近？" |
| PASS | emoji | "😂😂" | `unclear` | callout | 100 | "表情我見到，你想應承睇卡，定問清楚，定再近？" |
| PASS | kaomoji | "(^_^)" | `unclear` | callout | 100 | "你淨係打咗符號，你想應承睇卡，定問清楚，定再近？" |
| PASS | punct | "？？？" | `unclear` | callout | 100 | "你打咗一串點，你想應承睇卡，定問清楚，定再近？" |
| PASS | laugh | "哈哈哈哈" | `unclear` | callout | 100 | "你笑咗，但未講，你想應承睇卡，定問清楚，定再近？" |
| PASS | keyboard | "asdfjkl;" | `unclear` | callout | 100 | "咁，我未睇明你打乜，你想應承睇卡，定問清楚，定再近？" |
| PASS | vague | "隨便啦" | `unclear` | callout | 100 | "你咁講，你未講到你想點，你想應承睇卡，定問清楚，定再近？" |
| PASS | vague | "都可以" | `unclear` | callout | 100 | "你未講到你想點喎，你想應承睇卡，定問清楚，定再近？" |
| PASS | half | "我想" | `unclear` | callout | 100 | "你句嘢未講完，你想應承睇卡，定問清楚，定再近？" |
| PASS | half | "或者我" | `unclear` | callout | 100 | "你講到一半，你想應承睇卡，定問清楚，定再近？" |
| PASS | mixed | "我想入去又想停低" | `mixed` (want `mixed`) | callout | 100 | "你兩樣都想，你想應承睇卡，定問清楚，定再近？" |
| PASS | mixed | "我應撐但等陣先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣，你想應承睇卡，定問清楚，定再近？" |
| PASS | mixed | "天氣好熱但我又想入去" | `mixed` (want `mixed`) | callout | 100 | "你兩樣一齊講，你想應承睇卡，定問清楚，定再近？" |
| PASS | mixed | "我應承又想走" | `mixed` (want `mixed`) | callout | 100 | "你一句入面有兩樣，你想應承睇卡，定問清楚，定再近？" |
| PASS | mixed | "let me in但wait等陣" | `mixed` (want `mixed`) | callout | 100 | "你同時講咗兩樣嘢，你想應承睇卡，定問清楚，定再近？" |
| PASS | colloq | "唔該你開門俾我入去啦" | `enter_door` (want `enter_door`) | callout | 100 | "你想入去，你想應承睇卡，定問清楚，定再近？" |
| PASS | colloq | "應撐" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | ask_want | "你想點啊" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |

### sam / `s1` — 茶水間 22:40

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | success | "等等" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "等陣" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "停低先" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "好呀" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "得啦繼續" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "我應承" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "你想我點" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我應該點做" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | wait_soft | "未準備好" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | enter_soft | "開個門先" | `enter_door` (want `enter_door`) | hint | 100 | "你想入去呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | unclear | "嗯" | `unclear` | pressure | 100 | "嗯，你想接麵應承，定問清楚，定坐低？" |
| PASS | unclear | "……" | `unclear` | callout | 100 | "你淨係打咗標點呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | nonsense | "哈哈" | `unclear` | callout | 100 | "你笑咩呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | nonsense | "asdf" | `unclear` | callout | 100 | "我未睇明你打乜呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | nonsense | "kkkk" | `unclear` | callout | 100 | "你打嘅嘢我睇唔清呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | off_topic | "今日天氣點" | `off_topic` (want `off_topic`) | callout | 100 | "你講開第二樣呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | off_topic | "食咗飯未" | `off_topic` (want `off_topic`) | callout | 100 | "你講咗另一樣呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | mixed | "想入又未敢停低認位先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | empty | "" | `unclear` | callout | 100 | "你未打字呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | emoji | "😂" | `unclear` | callout | 100 | "你淨係貼咗個表情呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | emoji | "😂😂" | `unclear` | callout | 100 | "個表情我見到呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | kaomoji | "(^_^)" | `unclear` | callout | 100 | "你淨係打咗符號呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | punct | "？？？" | `unclear` | callout | 100 | "你打咗一串點呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | laugh | "哈哈哈哈" | `unclear` | callout | 100 | "你笑咗，但未講呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | keyboard | "asdfjkl;" | `unclear` | callout | 100 | "喂，我未睇明你打乜呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | vague | "隨便啦" | `unclear` | callout | 100 | "你咁講，你未講到想點呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | vague | "都可以" | `unclear` | callout | 100 | "你未講到想點喎，你想接麵應承，定問清楚，定坐低？" |
| PASS | half | "我想" | `unclear` | callout | 100 | "你句嘢未講完呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | half | "或者我" | `unclear` | callout | 100 | "你講到一半啫，你想接麵應承，定問清楚，定坐低？" |
| PASS | mixed | "我想入去又想停低" | `mixed` (want `mixed`) | callout | 100 | "你兩樣都想呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | mixed | "我應撐但等陣先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | mixed | "天氣好熱但我又想入去" | `mixed` (want `mixed`) | callout | 100 | "你兩樣一齊講呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | mixed | "我應承又想走" | `mixed` (want `mixed`) | callout | 100 | "你一句入面有兩樣呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | mixed | "let me in但wait等陣" | `mixed` (want `mixed`) | callout | 100 | "你同時講咗兩樣嘢呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | colloq | "唔該你開門俾我入去啦" | `enter_door` (want `enter_door`) | callout | 100 | "你想入去呀，你想接麵應承，定問清楚，定坐低？" |
| PASS | colloq | "應撐" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | ask_want | "你想點啊" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |

### sam / `s2x` — 影印機後

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | success | "等等" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "等陣" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "停低先" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | success | "好呀" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "得啦繼續" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "我應承" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | success | "你想我點" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我應該點做" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | success | "我走先" | `refuse` (want `refuse`) | close | 100 | _(advance)_ |
| PASS | success | "唔入喇" | `refuse` (want `refuse`) | close | 100 | _(advance)_ |
| PASS | wait_soft | "未準備好" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | enter_soft | "開個門先" | `enter_door` (want `enter_door`) | hint | 100 | "你想入去呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | unclear | "嗯" | `unclear` | pressure | 100 | "嗯，你想返工位當食完，定跟去，定問清楚？" |
| PASS | unclear | "……" | `unclear` | callout | 100 | "你淨係打咗標點呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | nonsense | "哈哈" | `unclear` | callout | 100 | "你笑咩呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | nonsense | "asdf" | `unclear` | callout | 100 | "我未睇明你打乜呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | nonsense | "kkkk" | `unclear` | callout | 100 | "你打嘅嘢我睇唔清呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | off_topic | "今日天氣點" | `off_topic` (want `off_topic`) | callout | 100 | "你講開第二樣呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | off_topic | "食咗飯未" | `off_topic` (want `off_topic`) | callout | 100 | "你講咗另一樣呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | mixed | "想入又未敢停低認位先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | empty | "" | `unclear` | callout | 100 | "你未打字呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | emoji | "😂" | `unclear` | callout | 100 | "你淨係貼咗個表情呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | emoji | "😂😂" | `unclear` | callout | 100 | "個表情我見到呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | kaomoji | "(^_^)" | `unclear` | callout | 100 | "你淨係打咗符號呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | punct | "？？？" | `unclear` | callout | 100 | "你打咗一串點呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | laugh | "哈哈哈哈" | `unclear` | callout | 100 | "你笑咗，但未講呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | keyboard | "asdfjkl;" | `unclear` | callout | 100 | "喂，我未睇明你打乜呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | vague | "隨便啦" | `unclear` | callout | 100 | "你咁講，你未講到想點呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | vague | "都可以" | `unclear` | callout | 100 | "你未講到想點喎，你想返工位當食完，定跟去，定問清楚？" |
| PASS | half | "我想" | `unclear` | callout | 100 | "你句嘢未講完呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | half | "或者我" | `unclear` | callout | 100 | "你講到一半啫，你想返工位當食完，定跟去，定問清楚？" |
| PASS | mixed | "我想入去又想停低" | `mixed` (want `mixed`) | callout | 100 | "你兩樣都想呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | mixed | "我應撐但等陣先" | `mixed` (want `mixed`) | callout | 100 | "你一句講咗兩樣呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | mixed | "天氣好熱但我又想入去" | `mixed` (want `mixed`) | callout | 100 | "你兩樣一齊講呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | mixed | "我應承又想走" | `mixed` (want `mixed`) | callout | 100 | "你一句入面有兩樣呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | mixed | "let me in但wait等陣" | `mixed` (want `mixed`) | callout | 100 | "你同時講咗兩樣嘢呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | colloq | "唔該你開門俾我入去啦" | `enter_door` (want `enter_door`) | callout | 100 | "你想入去呀，你想返工位當食完，定跟去，定問清楚？" |
| PASS | colloq | "應撐" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | ask_want | "你想點啊" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |

### short / `n0` — short-phrases 走廊 23:44

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | short | "嗯" | `unclear` (want `unclear`) | hint | 100 | "嗯，你想推門入去，定停低等等？" |
| PASS | short | "係" | `agree` (want `agree`) | hint | 100 | "你話好，你想推門入去，定停低等等？" |
| PASS | short | "做咩" | `ask_want` (want `ask_want`) | hint | 100 | "你問我點做，你想推門入去，定停低等等？" |
| PASS | short | "你好" | `greet` (want `greet`) | hint | 100 | "你好，我係 Vera，你想推門入去，定停低等等？" |
| PASS | short | "hi" | `greet` (want `greet`) | hint | 100 | "哈囉，我係 Vera，你想推門入去，定停低等等？" |
| PASS | short | "hello vera" | `greet` (want `greet`) | hint | 100 | "你好呀，Vera 喺度，你想推門入去，定停低等等？" |
| PASS | short | "哈囉" | `greet` (want `greet`) | hint | 100 | "哈囉，Vera 喺度，你想推門入去，定停低等等？" |
| PASS | short | "ok lah" | `agree` (want `agree`) | hint | 100 | "好，你想推門入去，定停低等等？" |
| PASS | short | "yes" | `agree` (want `agree`) | hint | 100 | "你應承，你想推門入去，定停低等等？" |
| PASS | short | "no" | `refuse` (want `refuse`) | hint | 100 | "你想走，你想推門入去，定停低等等？" |
| PASS | short | "唔得" | `refuse` (want `refuse`) | hint | 100 | "你話唔想，你想推門入去，定停低等等？" |
| PASS | short | "我走先" | `refuse` (want `refuse`) | hint | 100 | "咁，你想走，你想推門入去，定停低等等？" |
| PASS | short | "bye" | `refuse` (want `refuse`) | hint | 100 | "即係，你想走，你想推門入去，定停低等等？" |
| PASS | short | "食咗飯未" | `off_topic` (want `off_topic`) | hint | 100 | "你講開第二樣喇，你想推門入去，定停低等等？" |
| PASS | short | "what's up" | `ask_want` (want `ask_want`) | hint | 100 | "你想知點做，你想推門入去，定停低等等？" |
| PASS | short | "我鐘意你" | `flirt` (want `flirt`) | hint | 100 | "心急我知，你而家話我知係推門入去，定停低等等？" |
| PASS | short | "come closer" | `flirt` (want `flirt`) | hint | 100 | "想近我聽到，你話我知係推門入去，定停低等等？" |
| PASS | short | "你敢唔敢" | `challenge` (want `challenge`) | hint | 100 | "你問點解，你想推門入去，定停低等等？" |
| PASS | short | "快啲啦" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | short | "go" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | short | "推啦" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | short | "等等啦" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | short | "咩話" | `unclear` (want `unclear`) | hint | 100 | "你咁講，你未講到你想點，你想推門入去，定停低等等？" |
| PASS | short | "huh" | `unclear` (want `unclear`) | hint | 100 | "嗯，你想推門入去，定停低等等？" |
| PASS | nonsense | "asdfjk" | `unclear` (want `unclear`) | hint | 100 | "我未睇明你打乜，你想推門入去，定停低等等？" |
| PASS | nonsense | "哈哈" | `unclear` (want `unclear`) | hint | 100 | "你笑咩啫，你想推門入去，定停低等等？" |
| PASS | short | "繼續啦" | `agree` (want `agree`) | hint | 100 | "你話好，你想推門入去，定停低等等？" |
| PASS | short | "開門啦" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | short | "so what" | `ask_want` (want `ask_want`) | hint | 100 | "你問我點做，你想推門入去，定停低等等？" |
| PASS | short | "唔明" | `unclear` (want `unclear`) | hint | 100 | "你未講到你想點喎，你想推門入去，定停低等等？" |
| PASS | short | "好正" | `flirt` (want `flirt`) | hint | 100 | "呢句夠膽，你而家話我知係推門入去，定停低等等？" |
| PASS | short | "wait" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | short | "let's go" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | short | "點解要我留" | `challenge` (want `challenge`) | hint | 100 | "你頂真問，你想推門入去，定停低等等？" |
| PASS | short | "今日天氣好熱" | `off_topic` (want `off_topic`) | hint | 100 | "你講開第二樣喇，你想推門入去，定停低等等？" |
| PASS | short | "" | `unclear` (want `unclear`) | hint | 100 | "你未打字喎，你想推門入去，定停低等等？" |
| PASS | short | "😂" | `unclear` (want `unclear`) | hint | 100 | "你淨係貼咗個表情，你想推門入去，定停低等等？" |
| PASS | short | "(^_^)" | `unclear` (want `unclear`) | hint | 100 | "你淨係打咗符號，你想推門入去，定停低等等？" |
| PASS | short | "？？？" | `unclear` (want `unclear`) | hint | 100 | "你淨係打咗標點，你想推門入去，定停低等等？" |
| PASS | short | "隨便啦" | `unclear` (want `unclear`) | hint | 100 | "你咁講，你未講到你想點，你想推門入去，定停低等等？" |
| PASS | short | "我想" | `unclear` (want `unclear`) | hint | 100 | "你句嘢未講完喎，你想推門入去，定停低等等？" |
| PASS | short | "應撐" | `agree` (want `agree`) | hint | 100 | "好，你想推門入去，定停低等等？" |
| PASS | short | "我想入去又想停低" | `mixed` (want `mixed`) | hint | 100 | "你一句講咗兩樣，你想推門入去，定停低等等？" |
| PASS | short | "我應承但等陣先" | `mixed` (want `mixed`) | hint | 100 | "你兩樣都想，你想推門入去，定停低等等？" |
| PASS | short | "let me in但wait等陣" | `mixed` (want `mixed`) | hint | 100 | "你兩樣一齊講，你想推門入去，定停低等等？" |
| PASS | short | "我想入去" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | short | "open door" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | short | "go in" | `enter_door` (want `enter_door`) | close | 100 | _(advance)_ |
| PASS | short | "I agree" | `agree` (want `agree`) | hint | 100 | "你話好，你想推門入去，定停低等等？" |
| PASS | short | "agreed" | `agree` (want `agree`) | hint | 100 | "你應承，你想推門入去，定停低等等？" |
| PASS | short | "k" | `agree` (want `agree`) | hint | 100 | "得，你話好，你想推門入去，定停低等等？" |
| PASS | short | "yep" | `agree` (want `agree`) | hint | 100 | "好，我聽到，你想推門入去，定停低等等？" |
| PASS | short | "得得得" | `agree` (want `agree`) | hint | 100 | "咁，你話好，你想推門入去，定停低等等？" |
| PASS | short | "應成" | `agree` (want `agree`) | hint | 100 | "即係，你話好，你想推門入去，定停低等等？" |
| PASS | short | "唔好咁快" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | short | "stop" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | short | "what should I do" | `ask_want` (want `ask_want`) | hint | 100 | "你問我點做，你想推門入去，定停低等等？" |
| PASS | short | "我唔明" | `ask_want` (want `ask_want`) | hint | 100 | "你想知點做，你想推門入去，定停低等等？" |
| PASS | short | "why" | `challenge` (want `challenge`) | hint | 100 | "你問點解，你想推門入去，定停低等等？" |
| PASS | short | "錫我" | `flirt` (want `flirt`) | hint | 100 | "心急我知，你而家話我知係推門入去，定停低等等？" |
| PASS | short | "我想錫你" | `flirt` (want `flirt`) | hint | 100 | "想近我聽到，你話我知係推門入去，定停低等等？" |
| PASS | short | "ok but wait" | `mixed` (want `mixed`) | hint | 100 | "你一句講咗兩樣，你想推門入去，定停低等等？" |
| PASS | short | "好 但我未準備好" | `mixed` (want `mixed`) | hint | 100 | "你兩樣都想，你想推門入去，定停低等等？" |
| PASS | short | "入定唔入好" | `mixed` (want `mixed`) | hint | 100 | "你兩樣一齊講，你想推門入去，定停低等等？" |
| PASS | short | "推唔推門" | `mixed` (want `mixed`) | hint | 100 | "你一句入面有兩樣，你想推門入去，定停低等等？" |
| PASS | short | "我入定唔入" | `mixed` (want `mixed`) | hint | 100 | "你同時講咗兩樣嘢，你想推門入去，定停低等等？" |
| PASS | short | "唔想繼續" | `refuse` (want `refuse`) | hint | 100 | "你想走，你想推門入去，定停低等等？" |
| PASS | short | "然後呢" | `off_topic` | hint | 100 | "想跟住落去，你想推門入去，定停低等等？" |
| PASS | short | "多謝" | `off_topic` | hint | 100 | "唔使多謝，你想推門入去，定停低等等？" |
| PASS | short | "你話事" | `unclear` | hint | 100 | "你想交返俾我揀，呢步要你自己講，你想推門入去，定停低等等？" |
| PASS | short | "跳過" | `off_topic` | hint | 100 | "呢度跳唔到，你想推門入去，定停低等等？" |
| PASS | short | "1" | `unclear` | hint | 100 | "你淨係打咗個字母或者數字，你想推門入去，定停低等等？" |
| PASS | short | "我好攰" | `off_topic` | hint | 100 | "你攰我知，你想推門入去，定停低等等？" |
| PASS | short | "我好攰呀" | `off_topic` | hint | 100 | "你話攰，我聽到，你想推門入去，定停低等等？" |

### short / `n1` — short-phrases 週五 23:47

| Result | Cat | Input | Intent | Strat | Human | Reply / note |
|---|---|---|---|---|---|---|
| PASS | short | "嗯" | `unclear` (want `unclear`) | hint | 100 | "嗯，你想應承聽，定問清楚，定停低？" |
| PASS | short | "係" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "做咩" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | short | "你好" | `greet` (want `greet`) | hint | 100 | "你好，我係 Vera，你想應承聽，定問清楚，定停低？" |
| PASS | short | "hi" | `greet` (want `greet`) | hint | 100 | "哈囉，我係 Vera，你想應承聽，定問清楚，定停低？" |
| PASS | short | "hello vera" | `greet` (want `greet`) | hint | 100 | "你好呀，Vera 喺度，你想應承聽，定問清楚，定停低？" |
| PASS | short | "哈囉" | `greet` (want `greet`) | hint | 100 | "哈囉，Vera 喺度，你想應承聽，定問清楚，定停低？" |
| PASS | short | "ok lah" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "yes" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "no" | `refuse` (want `refuse`) | hint | 100 | "你想走，你想應承聽，定問清楚，定停低？" |
| PASS | short | "唔得" | `refuse` (want `refuse`) | hint | 100 | "你話唔想，你想應承聽，定問清楚，定停低？" |
| PASS | short | "我走先" | `refuse` (want `refuse`) | hint | 100 | "咁，你想走，你想應承聽，定問清楚，定停低？" |
| PASS | short | "bye" | `refuse` (want `refuse`) | hint | 100 | "即係，你想走，你想應承聽，定問清楚，定停低？" |
| PASS | short | "食咗飯未" | `off_topic` (want `off_topic`) | hint | 100 | "你講開第二樣喇，你想應承聽，定問清楚，定停低？" |
| PASS | short | "what's up" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | short | "我鐘意你" | `flirt` (want `flirt`) | hint | 100 | "近唔近，我聽到，你直接話我知係應承聽，定問清楚，定停低？" |
| PASS | short | "come closer" | `flirt` (want `flirt`) | hint | 100 | "你想埋嚟，我知，你直接話我知係應承聽，定問清楚，定停低？" |
| PASS | short | "你敢唔敢" | `challenge` (want `challenge`) | hint | 100 | "你問點解，你想應承聽，定問清楚，定停低？" |
| PASS | short | "快啲啦" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "go" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "推啦" | `enter_door` (want `enter_door`) | hint | 100 | "你想入去，你想應承聽，定問清楚，定停低？" |
| PASS | short | "等等啦" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | short | "咩話" | `unclear` (want `unclear`) | hint | 100 | "你咁講，你未講到你想點，你想應承聽，定問清楚，定停低？" |
| PASS | short | "huh" | `unclear` (want `unclear`) | hint | 100 | "嗯，你想應承聽，定問清楚，定停低？" |
| PASS | nonsense | "asdfjk" | `unclear` (want `unclear`) | hint | 100 | "我未睇明你打乜，你想應承聽，定問清楚，定停低？" |
| PASS | nonsense | "哈哈" | `unclear` (want `unclear`) | hint | 100 | "你笑咩啫，你想應承聽，定問清楚，定停低？" |
| PASS | short | "繼續啦" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "開門啦" | `enter_door` (want `enter_door`) | hint | 100 | "你話入去，你想應承聽，定問清楚，定停低？" |
| PASS | short | "so what" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | short | "唔明" | `unclear` (want `unclear`) | hint | 100 | "你未講到你想點喎，你想應承聽，定問清楚，定停低？" |
| PASS | short | "好正" | `flirt` (want `flirt`) | hint | 100 | "心急我知，你直接話我知係應承聽，定問清楚，定停低？" |
| PASS | short | "wait" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | short | "let's go" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "點解要我留" | `challenge` (want `challenge`) | hint | 100 | "你頂真問，你想應承聽，定問清楚，定停低？" |
| PASS | short | "今日天氣好熱" | `off_topic` (want `off_topic`) | hint | 100 | "你講開第二樣喇，你想應承聽，定問清楚，定停低？" |
| PASS | short | "" | `unclear` (want `unclear`) | hint | 100 | "你未打字喎，你想應承聽，定問清楚，定停低？" |
| PASS | short | "😂" | `unclear` (want `unclear`) | hint | 100 | "你淨係貼咗個表情，你想應承聽，定問清楚，定停低？" |
| PASS | short | "(^_^)" | `unclear` (want `unclear`) | hint | 100 | "你淨係打咗符號，你想應承聽，定問清楚，定停低？" |
| PASS | short | "？？？" | `unclear` (want `unclear`) | hint | 100 | "你淨係打咗標點，你想應承聽，定問清楚，定停低？" |
| PASS | short | "隨便啦" | `unclear` (want `unclear`) | hint | 100 | "你咁講，你未講到你想點，你想應承聽，定問清楚，定停低？" |
| PASS | short | "我想" | `unclear` (want `unclear`) | hint | 100 | "你句嘢未講完喎，你想應承聽，定問清楚，定停低？" |
| PASS | short | "應撐" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "我想入去又想停低" | `mixed` (want `mixed`) | hint | 100 | "你一句講咗兩樣，你想應承聽，定問清楚，定停低？" |
| PASS | short | "我應承但等陣先" | `mixed` (want `mixed`) | hint | 100 | "你兩樣都想，你想應承聽，定問清楚，定停低？" |
| PASS | short | "let me in但wait等陣" | `mixed` (want `mixed`) | hint | 100 | "你兩樣一齊講，你想應承聽，定問清楚，定停低？" |
| PASS | short | "我想入去" | `enter_door` (want `enter_door`) | hint | 100 | "你想入去，你想應承聽，定問清楚，定停低？" |
| PASS | short | "open door" | `enter_door` (want `enter_door`) | hint | 100 | "你話入去，你想應承聽，定問清楚，定停低？" |
| PASS | short | "go in" | `enter_door` (want `enter_door`) | hint | 100 | "咁，你想入去，你想應承聽，定問清楚，定停低？" |
| PASS | short | "I agree" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "agreed" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "k" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "yep" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "得得得" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "應成" | `agree` (want `agree`) | close | 100 | _(advance)_ |
| PASS | short | "唔好咁快" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | short | "stop" | `wait` (want `wait`) | close | 100 | _(advance)_ |
| PASS | short | "what should I do" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | short | "我唔明" | `ask_want` (want `ask_want`) | close | 100 | _(advance)_ |
| PASS | short | "why" | `challenge` (want `challenge`) | hint | 100 | "你問點解，你想應承聽，定問清楚，定停低？" |
| PASS | short | "錫我" | `flirt` (want `flirt`) | hint | 100 | "心急我知，你直接話我知係應承聽，定問清楚，定停低？" |
| PASS | short | "我想錫你" | `flirt` (want `flirt`) | hint | 100 | "想近我聽到，你而家話我知係應承聽，定問清楚，定停低？" |
| PASS | short | "ok but wait" | `mixed` (want `mixed`) | hint | 100 | "你一句入面有兩樣，你想應承聽，定問清楚，定停低？" |
| PASS | short | "好 但我未準備好" | `mixed` (want `mixed`) | hint | 100 | "你同時講咗兩樣嘢，你想應承聽，定問清楚，定停低？" |
| PASS | short | "入定唔入好" | `mixed` (want `mixed`) | hint | 100 | "咁，你一句講咗兩樣，你想應承聽，定問清楚，定停低？" |
| PASS | short | "推唔推門" | `mixed` (want `mixed`) | hint | 100 | "即係，你一句講咗兩樣，你想應承聽，定問清楚，定停低？" |
| PASS | short | "我入定唔入" | `mixed` (want `mixed`) | hint | 100 | "你一句講咗兩樣，你想應承聽，定問清楚，定停低？" |
| PASS | short | "唔想繼續" | `refuse` (want `refuse`) | hint | 100 | "你想走，你想應承聽，定問清楚，定停低？" |
| PASS | short | "然後呢" | `unclear` | hint | 100 | "想跟住落去，你想應承聽，定問清楚，定停低？" |
| PASS | short | "多謝" | `unclear` | hint | 100 | "唔使多謝，你想應承聽，定問清楚，定停低？" |
| PASS | short | "你話事" | `unclear` | hint | 100 | "你想交返俾我揀，呢步要你自己講，你想應承聽，定問清楚，定停低？" |
| PASS | short | "跳過" | `unclear` | hint | 100 | "呢度跳唔到，你想應承聽，定問清楚，定停低？" |
| PASS | short | "1" | `unclear` | hint | 100 | "你淨係打咗個字母或者數字，你想應承聽，定問清楚，定停低？" |
| PASS | short | "我好攰" | `unclear` | hint | 100 | "你攰我知，你想應承聽，定問清楚，定停低？" |
| PASS | short | "我好攰呀" | `unclear` | hint | 100 | "你話攰，我聽到，你想應承聽，定問清楚，定停低？" |

## How to run

```bash
node tools/auto-playtest.js
node tools/auto-playtest.js --seed=7 --chars=alex
node tools/auto-playtest.js --strict   # exit 1 if any FAIL
```

Local heuristics only — no paid LLM judge. Does not touch live play path.
