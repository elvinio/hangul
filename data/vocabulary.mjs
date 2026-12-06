// Rows: Korean|English|POS|optional Hanja. Order sets editorial priority.
const baseVocabulary = `사람|person|N
시간|time|N|時間
일|work / day / matter|N|日 (day)
것|thing|N
수|number / way / possibility|N|數 (number)
때|time / occasion|N
곳|place|N
말|speech / words / horse|N
집|house / home|N
나|I / me (informal)|Pron
저|I / me (humble) / that|Pron
너|you (informal)|Pron
우리|we / our|Pron
당신|you|Pron|當身
그|he / that|Pron
그녀|she|Pron|女 (녀)
그들|they|Pron
여러분|everyone / you all|Pron
누구|who|Pron
무엇|what|Pron
뭐|what (colloquial)|Pron
어디|where|Pron
언제|when|Adv
왜|why|Adv
어떻게|how|Adv
어느|which|Det
어떤|what kind of|Det
무슨|what kind of|Det
몇|how many / several|Det
이것|this thing|Pron
그것|that thing|Pron
저것|that thing over there|Pron
이거|this thing (colloquial)|Pron
그거|that thing (colloquial)|Pron
저거|that thing over there|Pron
거기|there|Pron
아무것도|nothing (with negation)|Pron
아무도|nobody (with negation)|Pron
모두|everyone / all|Adv
전부|all / entirety|N|全部
자기|oneself|Pron|自己
서로|each other|Adv
다른|other / different|Det
모든|all / every|Det
각|each|Det|各
새|new / bird|Det
헌|old / used|Det
첫|first|Det
다음|next|N
마지막|last / final|N
처음|first time / beginning|N
지금|now|N|只今
어제|yesterday|N
그제|day before yesterday|N
모레|day after tomorrow|N
방금|just now|Adv|方今
아까|a short while ago|Adv
나중|later|N
이제|now / from now on|Adv
곧|soon|Adv
벌써|already|Adv
이미|already|Adv
아직|still / not yet|Adv
항상|always|Adv|恒常
늘|always|Adv
보통|usually / ordinary|Adv|普通
자주|often|Adv
가끔|sometimes|Adv
때때로|occasionally|Adv
매일|every day|N|每日
매주|every week|N|每週
매달|every month|N
매년|every year|N|每年
다시|again|Adv
또|again / also|Adv
더|more|Adv
덜|less|Adv
가장|most|Adv
제일|most / first|Adv|第一
정말|really|Adv
진짜|real / really|Adv
아주|very|Adv
너무|too / very|Adv
매우|very|Adv
조금|a little|Adv
많이|a lot|Adv
잘|well|Adv
못|cannot / poorly|Adv
안|not / inside|Adv
빨리|quickly|Adv
천천히|slowly|Adv
그냥|just / as it is|Adv
직접|directly / in person|Adv|直接
계속|continuously|Adv|繼續
함께|together|Adv
혼자|alone|Adv
거의|almost|Adv
완전히|completely|Adv|完全
절대|absolutely / never|Adv|絶對
전혀|not at all|Adv
아마|probably|Adv
혹시|perhaps / by any chance|Adv|或是
꼭|certainly / necessarily|Adv
우선|first of all|Adv|優先
먼저|first / earlier|Adv
바로|right away / directly|Adv
따로|separately|Adv
대충|roughly|Adv
갑자기|suddenly|Adv
조용히|quietly|Adv
열심히|diligently|Adv|熱心
충분히|sufficiently|Adv|充分
특히|especially|Adv|特
실제로|actually|Adv|實際
아예|altogether / from the outset|Adv
도대체|on earth|Adv
대체로|generally|Adv|大體
그리고|and|Conj
그러나|however|Conj
하지만|but|Conj
그래서|so / therefore|Conj
그런데|but / by the way|Conj
근데|but (colloquial)|Conj
그러면|then / in that case|Conj
그래도|even so|Conj
그러니까|so / therefore|Conj
또는|or|Conj
아니면|or else|Conj
만약|if / in case|Adv|萬若
왜냐하면|because|Conj
따라서|therefore|Conj
즉|namely|Adv|卽
물론|of course|Adv|勿論
사실|fact / actually|N|事實
예|yes / example|Interj|例 (example)
네|yes / your|Interj
아니요|no (polite)|Interj
아뇨|no (polite, contracted)|Interj
응|yes (informal)|Interj
아니|no / not|Interj
안녕|hello / goodbye (informal)|Interj|安寧
고마워요|thank you (polite)|Phrase
고마워|thanks (informal)|Phrase
죄송합니다|I am sorry|Phrase|罪悚
죄송해요|I am sorry|Phrase|罪悚
미안합니다|I am sorry|Phrase|未安
실례합니다|excuse me|Phrase|失禮
괜찮습니다|it is okay|Phrase
괜찮아요|it is okay|Phrase
알겠습니다|I understand|Phrase
모르겠어요|I do not know|Phrase
주세요|please give me|Phrase
제발|please (pleading)|Adv
잠깐|a moment|N
잠깐만|just a moment|Phrase
어서|quickly / come on|Adv
여보세요|hello (on phone)|Phrase
안녕히 가세요|goodbye (to someone leaving)|Phrase
안녕히 계세요|goodbye (to someone staying)|Phrase
반갑습니다|nice to meet you|Phrase
처음 뵙겠습니다|pleased to meet you|Phrase
잘 먹겠습니다|thank you for the meal (before eating)|Phrase
잘 먹었습니다|thank you for the meal (after eating)|Phrase
수고하세요|keep up the good work|Phrase
수고하셨습니다|thank you for your hard work|Phrase
축하합니다|congratulations|Phrase|祝賀
사랑해요|I love you|Phrase
도와주세요|please help me|Phrase
얼마예요|how much is it?|Phrase
어디예요|where is it?|Phrase
화장실 어디예요|where is the toilet?|Phrase
영어 할 수 있어요|can you speak English?|Phrase
한국어 잘 못해요|I cannot speak Korean well|Phrase
천천히 말해 주세요|please speak slowly|Phrase
다시 말해 주세요|please say it again|Phrase
이거 주세요|this one please|Phrase
물 주세요|water please|Phrase
계산해 주세요|the bill please|Phrase
포장해 주세요|takeaway please|Phrase
조심하세요|please be careful|Phrase|操心
좋은 하루 보내세요|have a nice day|Phrase
안 돼요|not allowed / cannot do|Phrase
안 돼|no / cannot|Phrase
하지 마세요|please do not do it|Phrase
가족|family|N|家族
부모|parents|N|父母
부모님|parents (honorific)|N|父母 (부모)
아버지|father|N
어머니|mother|N
아빠|dad|N
엄마|mom|N
아들|son|N
딸|daughter|N
아이|child|N
아기|baby|N
형|older brother (male speaker)|N|兄
오빠|older brother (female speaker)|N
누나|older sister (male speaker)|N
언니|older sister (female speaker)|N
동생|younger sibling|N|同生
남동생|younger brother|N|男同生
여동생|younger sister|N|女同生
형제|brothers / siblings|N|兄弟
자매|sisters|N|姊妹
할아버지|grandfather|N
할머니|grandmother|N
손자|grandson|N|孫子
손녀|granddaughter|N|孫女
남편|husband|N|男便
아내|wife|N
부부|married couple|N|夫婦
친구|friend|N|親舊
친척|relative|N|親戚
이웃|neighbor|N
선생님|teacher|N|先生
의사|doctor / intention|N|醫師 (doctor)
간호사|nurse|N|看護師
직원|employee / staff|N|職員
손님|guest / customer|N
고객|customer|N|顧客
사장|company president / owner|N|社長
점원|shop assistant|N|店員
기사|driver / article / engineer|N|技師 / 記事
경찰|police|N|警察
군인|soldier|N|軍人
회사원|office worker|N|會社員
공무원|civil servant|N|公務員
작가|writer|N|作家
가수|singer|N|歌手
배우|actor|N|俳優
요리사|cook / chef|N|料理師
변호사|lawyer|N|辯護士
교수|professor|N|敎授
연구원|researcher|N|硏究員
운동선수|athlete|N|運動選手
외국인|foreigner|N|外國人
한국인|Korean person|N|韓國人
중국인|Chinese person|N|中國人
일본인|Japanese person|N|日本人
나이|age|N
이름|name|N
성명|full name|N|姓名
성별|sex / gender|N|性別
생일|birthday|N|生日
주소|address|N|住所
국적|nationality|N|國籍
여권|passport|N|旅券
신분증|identity card|N|身分證
직업|occupation|N|職業
전화번호|telephone number|N|電話番號
번호|number|N|番號
나라|country|N
국가|nation|N|國家
도시|city|N|都市
마을|village|N
동네|neighborhood|N
수도|capital / water supply|N|首都 / 水道
서울|Seoul|N
부산|Busan|N|釜山
인천|Incheon|N|仁川
대구|Daegu|N|大邱
대전|Daejeon|N|大田
광주|Gwangju|N|光州
경주|Gyeongju|N|慶州
한국|Korea|N|韓國
중국|China|N|中國
일본|Japan|N|日本
미국|United States|N|美國
영국|United Kingdom|N|英國
싱가포르|Singapore|N
말레이시아|Malaysia|N
태국|Thailand|N|泰國
베트남|Vietnam|N
대만|Taiwan|N|臺灣
외국|foreign country|N|外國
해외|overseas|N|海外
세계|world|N|世界
지구|Earth|N|地球
지역|region|N|地域
장소|place|N|場所
위치|location|N|位置
거리|street / distance|N|距離 (distance)
건물|building|N|建物
아파트|apartment|N
주택|house / residence|N|住宅
방|room|N|房
거실|living room|N|居室
부엌|kitchen|N
주방|kitchen|N|廚房
침실|bedroom|N|寢室
욕실|bathroom|N|浴室
창문|window|N|窓門
벽|wall|N|壁
바닥|floor / bottom|N
천장|ceiling|N
지붕|roof|N
마당|yard|N
베란다|veranda / balcony|N
침대|bed|N|寢臺
이불|blanket|N
베개|pillow|N
책상|desk|N|冊床
의자|chair|N|椅子
탁자|table|N|卓子
식탁|dining table|N|食卓
소파|sofa|N
거울|mirror|N
옷장|wardrobe|N
냉장고|refrigerator|N|冷藏庫
냉동고|freezer|N|冷凍庫
세탁기|washing machine|N|洗濯機
청소기|vacuum cleaner|N|淸掃機
에어컨|air conditioner|N
선풍기|electric fan|N|扇風機
난방|heating|N|暖房
냉방|air conditioning / cooling|N|冷房
전기|electricity|N|電氣
전등|electric light|N|電燈
전구|light bulb|N|電球
콘센트|electrical outlet|N
스위치|switch|N
리모컨|remote control|N
열쇠|key|N
자물쇠|lock|N
비누|soap|N
샴푸|shampoo|N
치약|toothpaste|N|齒藥
칫솔|toothbrush|N
휴지|tissue / toilet paper|N|休紙
화장지|toilet paper|N|化粧紙
세제|detergent|N|洗劑
쓰레기봉투|rubbish bag|N
종이|paper|N
책|book|N|冊
공책|notebook|N|空冊
연필|pencil|N|鉛筆
볼펜|ballpoint pen|N
지우개|eraser|N
필통|pencil case|N|筆筒
가위|scissors|N
칼|knife|N
풀|glue / grass|N
자|ruler / person (suffix)|N
가방|bag|N
지갑|wallet|N|紙匣
우산|umbrella|N|雨傘
안경|glasses|N|眼鏡
시계|clock / watch|N|時計
휴대폰|mobile phone|N|携帶 (휴대)
핸드폰|mobile phone|N
스마트폰|smartphone|N
컴퓨터|computer|N
노트북|laptop / notebook|N
키보드|keyboard|N
마우스|mouse|N
화면|screen|N|畫面
배터리|battery|N
충전기|charger|N|充電器
이어폰|earphones|N
헤드폰|headphones|N
사진|photograph|N|寫眞
카메라|camera|N
동영상|video|N|動映像
영상|video / image|N|映像
인터넷|internet|N
웹사이트|website|N
앱|app|N
파일|file|N
설정|settings|N|設定
검색|search|N|檢索
삭제|deletion|N|削除
저장|storage / saving|N|貯藏
설치|installation|N|設置
업데이트|update|N
다운로드|download|N
로그인|log in|N
로그아웃|log out|N
회원|member|N|會員
계정|account|N|計定
인증|authentication / certification|N|認證
오류|error|N|誤謬
확인|confirmation|N|確認
취소|cancellation|N|取消
완료|completion|N|完了
선택|selection|N|選擇
이전|previous / before|N|以前
다음|next|N
목록|list|N|目錄
도움말|help|N
언어|language|N|言語
영어|English language|N|英語
중국어|Chinese language|N|中國語
일본어|Japanese language|N|日本語
한글|Hangul / Korean alphabet|N
한자|Chinese characters / Hanja|N|漢字
단어|word|N|單語
문장|sentence|N|文章
글자|letter / character|N
문자|character / text message|N|文字
뜻|meaning|N
의미|meaning|N|意味
발음|pronunciation|N|發音
문법|grammar|N|文法
번역|translation|N|飜譯
사전|dictionary / beforehand|N|辭典 / 事前
질문|question|N|質問
대답|answer|N|對答
문제|problem / question|N|問題
답|answer|N|答
설명|explanation|N|說明
예문|example sentence|N|例文
공부|study|N|工夫
교육|education|N|敎育
수업|class / lesson|N|授業
교실|classroom|N|敎室
교과서|textbook|N|敎科書
시험|exam|N|試驗
성적|grades / results|N|成績
학년|school year / grade|N|學年
대학교|university|N|大學校
초등학교|elementary school|N|初等學校
중학교|middle school|N|中學校
고등학교|high school|N|高等學校
도서관|library|N|圖書館
운동장|sports ground|N|運動場
회사|company|N|會社
직장|workplace|N|職場
업무|work / duties|N|業務
회의|meeting|N|會議
보고서|report|N|報告書
자료|data / materials|N|資料
정보|information|N|情報
기록|record|N|記錄
연구|research|N|硏究
과학|science|N|科學
기술|technology / skill|N|技術
수학|mathematics|N|數學
역사|history|N|歷史
문화|culture|N|文化
사회|society|N|社會
경제|economy|N|經濟
정치|politics|N|政治
법|law / method|N|法
정부|government|N|政府
대통령|president|N|大統領
선거|election|N|選擧
권리|right / entitlement|N|權利
책임|responsibility|N|責任
자유|freedom|N|自由
평화|peace|N|平和
전쟁|war|N|戰爭
뉴스|news|N
방송|broadcast|N|放送
기사|article / driver|N|記事 / 技師
기자|reporter|N|記者
영화|movie|N|映畫
음악|music|N|音樂
노래|song|N
춤|dance|N
그림|picture / painting|N
소설|novel|N|小說
만화|comics / cartoon|N|漫畫
게임|game|N
취미|hobby|N|趣味
여행|travel|N|旅行
관광|sightseeing|N|觀光
휴가|vacation|N|休暇
운동|exercise / movement|N|運動
축구|football / soccer|N|蹴球
야구|baseball|N|野球
농구|basketball|N|籠球
테니스|tennis|N
등산|hiking / mountain climbing|N|登山
달리기|running|N
산책|walk / stroll|N|散策
낚시|fishing|N
요리|cooking / dish|N|料理
독서|reading|N|讀書
쇼핑|shopping|N
몸|body|N
머리|head / hair|N
얼굴|face|N
코|nose|N
입|mouth|N
귀|ear|N
이|tooth / this|N
치아|tooth / teeth|N|齒牙
혀|tongue|N
목|neck / throat|N
어깨|shoulder|N
팔|arm|N
손|hand|N
손가락|finger|N
가슴|chest|N
등|back / etc.|N
허리|waist / lower back|N
배|belly / pear / boat|N
다리|leg / bridge|N
무릎|knee|N
발|foot|N
발가락|toe|N
피|blood|N
뼈|bone|N
근육|muscle|N|筋肉
심장|heart|N|心臟
폐|lung|N|肺
간|liver / interval|N|肝 (liver)
피부|skin|N|皮膚
건강|health|N|健康
병|illness / bottle|N|病 (illness)
감기|cold (illness)|N|感氣
기침|cough|N
열|fever / heat / ten|N|熱 (heat)
두통|headache|N|頭痛
복통|abdominal pain|N|腹痛
통증|pain|N|痛症
상처|wound|N|傷處
약|medicine / approximately|N|藥 / 約
진통제|painkiller|N|鎭痛劑
소화제|digestive medicine|N|消化劑
처방전|prescription|N|處方箋
치료|treatment|N|治療
수술|surgery|N|手術
검사|examination / test|N|檢査
진료|medical consultation|N|診療
환자|patient|N|患者
치과|dentist / dentistry|N|齒科
내과|internal medicine|N|內科
외과|surgery department|N|外科
안과|ophthalmology|N|眼科
피부과|dermatology|N|皮膚科
소아과|pediatrics|N|小兒科
응급|emergency|N|應急
구급차|ambulance|N|救急車
보험|insurance|N|保險
사고|accident / thinking|N|事故 / 思考
운전석|driver's seat|N|運轉席
자동차|car|N|自動車
승용차|passenger car|N|乘用車
트럭|truck|N
오토바이|motorcycle|N
기차|train|N|汽車
열차|train|N|列車
지하철|subway|N|地下鐵
전철|electric train / subway|N|電鐵
역|station|N|驛
기차역|train station|N|汽車驛
공항철도|airport railway|N|空港鐵道
항공권|air ticket|N|航空券
비행기|airplane|N|飛行機
항공사|airline|N|航空社
탑승|boarding|N|搭乘
탑승구|boarding gate|N|搭乘口
탑승권|boarding pass|N|搭乘券
수하물|baggage|N|手荷物
짐|luggage / load|N
수속|formalities / check-in procedure|N|手續
입국|entry into a country|N|入國
출국|departure from a country|N|出國
세관|customs|N|稅關
면세점|duty-free shop|N|免稅店
항구|port|N|港口
항만|harbor|N|港灣
선박|ship|N|船舶
여객선|passenger ferry|N|旅客船
운항|navigation / flight operation|N|運航
지연|delay|N|遲延
결항|cancellation of flight or sailing|N|缺航
편도|one-way|N|片道
왕복|round trip|N|往復
교통|traffic / transport|N|交通
교통편|means of transport|N|交通便
신호등|traffic light|N|信號燈
교차로|intersection|N|交叉路
사거리|four-way intersection|N
고속도로|expressway|N|高速道路
국도|national road|N|國道
터널|tunnel|N
다리|bridge / leg|N
차선|lane|N|車線
차량|vehicle|N|車輛
도로명|road name|N|道路名
주소지|address / residence|N|住所地
앞|front|N
뒤|back / behind|N
위|above / top / stomach|N
아래|below / bottom|N
밑|underneath|N
옆|side / beside|N
밖|outside|N
안쪽|inside / inner side|N
바깥|outside|N
사이|between / interval|N
근처|nearby / vicinity|N|近處
주변|surroundings|N|周邊
건너편|opposite side|N
맞은편|opposite side|N
북쪽|north side|N|北 (북)
남쪽|south side|N|南 (남)
동쪽|east side|N|東 (동)
서쪽|west side|N|西 (서)
동서남북|east west south north|N|東西南北
우측|right side|N|右側
좌측|left side|N|左側
정면|front / face-on|N|正面
후면|rear side|N|後面
지하|underground / basement|N|地下
지상|above ground|N|地上
옥상|rooftop|N|屋上
통로|passageway|N|通路
복도|corridor|N|複道
에스컬레이터|escalator|N
승강기|elevator|N|昇降機
승차|getting on a vehicle|N|乘車
하차|getting off a vehicle|N|下車
하차장|drop-off area|N|下車場
승차권|ticket for transport|N|乘車券
주차가능|parking available|Phrase
만차|parking full|N|滿車
주차단속|parking enforcement|N|駐車團束
유턴|U-turn|N
감속|slow down / deceleration|N|減速
과속|speeding|N|過速
단속|enforcement|N|團束
통제|control / restriction|N|統制
진입금지|no entry for vehicles|N|進入禁止
진입|entry|N|進入
출구전용|exit only|Phrase
보호구역|protected zone|N|保護區域
어린이보호구역|school zone / child protection zone|N
횡단|crossing|N|橫斷
공사|construction|N|工事
공사장|construction site|N|工事場
안내판|information sign|N|案內板
표지판|signboard|N|標識板
이용안내|usage information|N|利用案內
주의사항|precautions|N|注意事項
금지사항|prohibited activities|N|禁止事項
경고|warning|N|警告
고장|breakdown / malfunction|N|故障
점검|inspection|N|點檢
정비|maintenance|N|整備
수리|repair|N|修理
화재|fire|N|火災
대피|evacuation|N|待避
대피로|evacuation route|N|待避路
위험물|hazardous materials|N|危險物
출입|entry and exit|N|出入
출입문|entrance door|N|出入門
개인정보|personal information|N|個人情報
이용|use / utilization|N|利用
이용객|users / visitors|N|利用客
이용권|usage pass|N|利用券
이용료|usage fee|N|利用料
입장객|visitor / entrant|N|入場客
방문객|visitor|N|訪問客
관람|viewing / watching|N|觀覽
관람객|spectator / visitor|N|觀覽客
관람시간|viewing hours|N|觀覽時間
전시|exhibition|N|展示
전시관|exhibition hall|N|展示館
체험|experience (hands-on)|N|體驗
체험관|experience center|N|體驗館
기념관|memorial hall|N|紀念館
유적지|historic site|N|遺跡地
문화재|cultural heritage|N|文化財
궁전|palace|N|宮殿
사찰|Buddhist temple|N|寺刹
절|Buddhist temple / bow|N
교회|church|N|敎會
성당|Catholic church|N|聖堂
도서|books / islands|N|圖書 / 島嶼
섬|island|N
강|river|N|江
하천|river / stream|N|河川
호수|lake|N|湖水
연못|pond|N
계곡|valley|N|溪谷
동굴|cave|N|洞窟
숲|forest|N
나무|tree / wood|N
풀밭|grassland|N
들판|field / plain|N
밭|field (crops)|N
논|rice paddy|N
농장|farm|N|農場
목장|ranch|N|牧場
언덕|hill|N
정상|summit / normal|N|頂上 / 正常
분화구|volcanic crater|N|噴火口
화산|volcano|N|火山
용암|lava|N|熔岩
현무암|basalt|N|玄武岩
암석|rock|N|岩石
돌|stone|N
모래|sand|N
흙|soil|N
자갈|gravel / pebble|N
파도|wave|N|波濤
물결|ripple / wave|N
조수|tide / assistant|N|潮水 / 助手
밀물|high / incoming tide|N
썰물|ebb / outgoing tide|N
해안선|coastline|N|海岸線
기후|climate|N|氣候
계절|season|N|季節
봄|spring|N
여름|summer|N
가을|autumn|N
겨울|winter|N
하늘|sky|N
구름|cloud|N
태양|sun|N|太陽
해|sun / year|N
달|moon / month|N
별|star|N
햇빛|sunlight|N
일출|sunrise|N|日出
일몰|sunset|N|日沒
안개|fog|N
서리|frost|N
얼음|ice|N
천둥|thunder|N
번개|lightning|N
태풍|typhoon|N|颱風
폭우|heavy rain|N|暴雨
폭설|heavy snow|N|暴雪
강풍|strong wind|N|强風
습도|humidity|N|濕度
기온|air temperature|N|氣溫
기상|weather conditions|N|氣象
일기예보|weather forecast|N|日氣豫報
동물|animal|N|動物
식물|plant|N|植物
곤충|insect|N|昆蟲
벌레|bug / insect|N
개|dog / counter for objects|N
강아지|puppy|N
고양이|cat|N
토끼|rabbit|N
쥐|mouse / rat|N
햄스터|hamster|N
말|horse / words|N
소|cow / cattle|N
돼지|pig|N
양|sheep / quantity|N
염소|goat / chlorine|N|鹽素 (chlorine)
사슴|deer|N
곰|bear|N
호랑이|tiger|N
사자|lion|N|獅子
코끼리|elephant|N
원숭이|monkey|N
여우|fox|N
늑대|wolf|N
다람쥐|squirrel / chipmunk|N
거북이|turtle|N
개구리|frog|N
뱀|snake|N
도마뱀|lizard|N
오리|duck|N
비둘기|pigeon|N
까치|magpie|N
갈매기|seagull|N
독수리|eagle|N
펭귄|penguin|N
고래|whale|N
돌고래|dolphin|N
상어|shark|N
문어|octopus|N
오징어|squid|N
게|crab|N
달팽이|snail|N
거미|spider|N
개미|ant|N
벌|bee / punishment|N
나비|butterfly|N
무당벌레|ladybug|N
진딧물|aphid|N
잠자리|dragonfly / sleeping place|N
모기|mosquito|N
파리|fly|N
바퀴벌레|cockroach|N
지렁이|earthworm|N
잎|leaf|N
뿌리|root|N
줄기|stem / trunk|N
가지|branch / eggplant / kind|N
씨앗|seed|N
열매|fruit / berry|N
꽃잎|petal|N
장미|rose|N|薔薇
벚꽃|cherry blossom|N
튤립|tulip|N
해바라기|sunflower|N
소나무|pine tree|N
대나무|bamboo|N
이끼|moss|N
수초|aquatic plant|N|水草
수족관|aquarium|N|水族館
어항|fish tank / fishing port|N|魚缸 / 漁港
먹이|animal food / prey|N
사료|animal feed|N|飼料
수질|water quality|N|水質
산소|oxygen|N|酸素
여과기|filter|N|濾過器
온도계|thermometer|N|溫度計
생물|living organism|N|生物
자연|nature|N|自然
환경|environment|N|環境
보호|protection|N|保護
오염|pollution|N|汚染
자원|resource|N|資源
에너지|energy|N
음식|food|N|飮食
재료|ingredient / material|N|材料
쌀|rice (uncooked)|N
현미|brown rice|N|玄米
보리|barley|N
밀|wheat|N
밀가루|flour|N
콩|bean|N
두부|tofu|N|豆腐
콩나물|soybean sprouts|N
숙주나물|mung bean sprouts|N
양파|onion|N|洋 (양)
대파|large green onion|N
파|green onion|N
마늘|garlic|N
생강|ginger|N|生薑
고추|chili pepper|N
피망|bell pepper|N
오이|cucumber|N
당근|carrot|N
무|radish|N
배추|napa cabbage|N
양배추|cabbage|N|洋 (양)
상추|lettuce|N
시금치|spinach|N
버섯|mushroom|N
호박|pumpkin / squash|N
옥수수|corn|N
토마토|tomato|N
브로콜리|broccoli|N
깻잎|perilla leaf|N
사과|apple / apology|N|沙果 / 謝過
바나나|banana|N
딸기|strawberry|N
포도|grapes|N|葡萄
수박|watermelon|N
참외|Korean melon|N
복숭아|peach|N
자두|plum|N
오렌지|orange|N
레몬|lemon|N
파인애플|pineapple|N
망고|mango|N
감|persimmon / sense|N
밤|chestnut / night|N
호두|walnut|N|胡桃
잣|pine nut|N
깨|sesame seed|N
참깨|sesame seed|N
참기름|sesame oil|N
식용유|cooking oil|N|食用油
간장|soy sauce|N
된장|soybean paste|N
고추장|red chili paste|N
쌈장|dipping paste for wraps|N
식초|vinegar|N|食醋
후추|pepper|N|胡椒
고춧가루|chili powder|N
꿀|honey|N
버터|butter|N
치즈|cheese|N
요구르트|yogurt|N
요거트|yogurt|N
달걀|egg|N
삶은 계란|boiled egg|Phrase
계란후라이|fried egg|N
치킨|fried chicken / chicken|N
튀김|fried food / fritter|N
구이|grilled dish|N
찜|steamed or braised dish|N
볶음|stir-fried dish|N
조림|simmered dish|N
탕|soup / stew|N|湯
국|soup|N
찌개|stew|N
불고기|marinated grilled beef|N
제육볶음|spicy stir-fried pork|N
잡채|stir-fried glass noodles|N|雜菜
삼계탕|ginseng chicken soup|N|蔘鷄湯
설렁탕|ox bone soup|N
곰탕|beef soup|N
갈비탕|short rib soup|N|湯 (탕)
감자탕|pork bone soup|N
순두부찌개|soft tofu stew|N
부대찌개|army stew|N|部隊 (부대)
미역국|seaweed soup|N
콩나물국|bean sprout soup|N
해장국|hangover soup|N
육개장|spicy shredded beef soup|N
돼지국밥|pork soup with rice|N
국밥|soup with rice|N
볶음밥|fried rice|N
오므라이스|omelet rice|N
돌솥비빔밥|hot stone pot bibimbap|N
회덮밥|raw fish rice bowl|N
덮밥|rice bowl with topping|N
초밥|sushi|N|醋 (초)
돈까스|pork cutlet|N
돈가스|pork cutlet|N
짜장면|black bean noodles|N
자장면|black bean noodles|N
짬뽕|spicy seafood noodle soup|N
탕수육|sweet and sour pork|N|糖醋肉
우동|udon noodles|N
잔치국수|banquet noodles|N
쫄면|chewy spicy noodles|N
막국수|buckwheat noodles|N
물냉면|cold noodles in broth|N
비빔냉면|spicy mixed cold noodles|N
메밀|buckwheat|N
수제비|hand-torn noodle soup|N
떡|rice cake|N
떡국|rice cake soup|N
순대|Korean blood sausage|N
어묵|fish cake|N|魚 (어)
오뎅|fish cake (colloquial)|N
핫도그|hot dog / corn dog|N
호떡|sweet filled pancake|N
붕어빵|fish-shaped pastry|N
김|seaweed / steam|N
미역|seaweed|N
다시마|kelp|N
멸치|anchovy|N
참치|tuna|N
연어|salmon|N
광어|flatfish|N|廣魚
우럭|rockfish|N
갈치조림|braised hairtail fish|N
고등어구이|grilled mackerel|N
굴|oyster / cave|N
홍합|mussel|N|紅蛤
바지락|Manila clam|N
조개구이|grilled shellfish|N
대게|snow crab|N
꽃게|blue crab / swimming crab|N
낙지|small octopus|N
쭈꾸미|webfoot octopus (common menu spelling)|N
주꾸미|webfoot octopus|N
한치|spear squid|N
전복구이|grilled abalone|N
고등어회|raw mackerel|N
등심|loin / sirloin|N
안심|tenderloin / relief|N|安心 (relief)
목살|pork neck|N
항정살|pork jowl|N
갈매기살|pork skirt meat|N
오겹살|five-layer pork belly|N
양고기|lamb / mutton|N
오리고기|duck meat|N
닭갈비|spicy stir-fried chicken|N
양념|seasoning / marinade|N
양념치킨|seasoned fried chicken|N
후라이드치킨|plain fried chicken|N
한우|Korean native beef|N|韓牛
생고기|raw meat|N
냉면사리|extra cold noodles|N
사리|extra noodles / added ingredient|N
곱빼기|large portion|N
보통맛|regular flavor|N
매콤|pleasantly spicy|Adv
단맛|sweet taste|N
짠맛|salty taste|N
쓴맛|bitter taste|N
신맛|sour taste|N
국물요리|soup dishes|N
안주|food served with alcohol|N|按酒
맥주|beer|N|麥酒
소주|soju|N|燒酒
막걸리|Korean rice wine|N
와인|wine|N
콜라|cola|N
사이다|clear lemon-lime soda|N
탄산수|sparkling water|N|炭酸水
아메리카노|Americano coffee|N
라떼|latte|N
홍차|black tea|N|紅茶
보리차|barley tea|N
유자차|citron tea|N|柚子茶
식혜|sweet rice drink|N|食醯
수정과|cinnamon punch|N|水正果
과자|snacks / confectionery|N|菓子
초콜릿|chocolate|N
사탕|candy|N|砂糖
케이크|cake|N
도넛|doughnut|N
쿠키|cookie|N
팥|red bean|N
팥빙수|red bean shaved ice|N
빙수|shaved ice dessert|N|氷水
디저트|dessert|N
빵집|bakery|N
제과점|bakery / confectionery shop|N|製菓店
반찬가게|side dish shop|N
정육점|butcher shop|N|精肉店
횟집|raw fish restaurant|N
분식집|snack food restaurant|N
식당가|restaurant area|N|食堂街
푸드코트|food court|N
주문서|order form|N|注文書
주문번호|order number|N|注文番號
호출|call / summons|N|呼出
번호표|number ticket|N|番號票
진동벨|vibrating pager|N|振動 (진동)
식기|tableware|N|食器
접시|plate|N
그릇|bowl / dish|N
컵|cup|N
잔|glass / cup|N|盞
숟가락|spoon|N
젓가락|chopsticks|N
수저|spoon and chopsticks|N
포크|fork|N
빨대|straw|N
냅킨|napkin|N
물티슈|wet wipes|N
앞치마|apron|N
주전자|kettle / pitcher|N
냄비|pot|N
프라이팬|frying pan|N
전자레인지|microwave oven|N|電子 (전자)
오븐|oven|N
가스레인지|gas stove|N
밥솥|rice cooker|N
용기|container / courage|N|容器 / 勇氣
용량|capacity / volume|N|容量
중량|weight|N|重量
총량|total amount|N|總量
성분|ingredient / component|N|成分
영양|nutrition|N|營養
단백질|protein|N|蛋白質
탄수화물|carbohydrate|N|炭水化物
지방|fat / region|N|脂肪 / 地方
나트륨|sodium|N
칼로리|calorie|N
당류|sugars|N|糖類
보관|storage / keeping|N|保管
냉장보관|keep refrigerated|Phrase
냉동보관|keep frozen|Phrase
직사광선|direct sunlight|N|直射光線
개봉|opening / unsealing|N|開封
제조일자|manufacturing date|N|製造日字
소비기한|use-by date|N|消費期限
제조사|manufacturer|N|製造社
제품|product|N|製品
상품|goods / product|N|商品
물건|object / goods|N|物件
종류|type / kind|N|種類
색깔|color|N|色 (색)
색|color|N|色
빨간색|red|N
파란색|blue|N
노란색|yellow|N
초록색|green|N|草綠色
녹색|green|N|綠色
검은색|black|N
흰색|white|N
하얀색|white|N
회색|gray|N|灰色
갈색|brown|N|褐色
분홍색|pink|N|粉紅色
보라색|purple|N
주황색|orange color|N|朱黃色
남색|navy blue|N|藍色
크기|size|N
길이|length|N
높이|height|N
너비|width|N
무게|weight|N
두께|thickness|N
모양|shape|N|模樣
옷|clothing|N
바지|pants|N
청바지|jeans|N
치마|skirt|N
원피스|dress|N
셔츠|shirt|N
티셔츠|T-shirt|N
코트|coat|N
재킷|jacket|N
점퍼|jacket / jumper|N
스웨터|sweater|N
운동복|sportswear|N|運動服
잠옷|pajamas|N
속옷|underwear|N
양말|socks|N|洋襪
신발|shoes|N
운동화|sneakers|N|運動靴
구두|dress shoes|N
슬리퍼|slippers|N
모자|hat|N|帽子
장갑|gloves|N|掌匣
목도리|scarf|N
벨트|belt|N
단추|button|N
지퍼|zipper|N
사이즈|size|N
탈의실|changing room|N|脫衣室
백화점|department store|N|百貨店
가게|shop|N
상점|shop|N|商店
매점|small shop / kiosk|N|賣店
서점|bookstore|N|書店
문구점|stationery shop|N|文具店
안경점|optician|N|眼鏡店
미용실|hair salon|N|美容室
이발소|barber shop|N|理髮所
세탁소|laundry / dry cleaner|N|洗濯所
은행|bank / ginkgo|N|銀行 / 銀杏
우체국|post office|N|郵遞局
우편|mail|N|郵便
편지|letter|N|便紙
봉투|envelope / bag|N|封套
소포|parcel|N|小包
돈|money|N
동전|coin|N|銅錢
지폐|banknote|N|紙幣
원|won / circle / origin|N|圓 (circle)
환전|currency exchange|N|換錢
환율|exchange rate|N|換率
입금|deposit|N|入金
출금|withdrawal|N|出金
송금|money transfer|N|送金
잔액|remaining balance|N|殘額
계좌|bank account|N|計座
통장|bankbook|N|通帳
이자|interest|N|利子
대출|loan|N|貸出
세금|tax|N|稅金
월급|monthly salary|N|月給
수입|income / import|N|收入 / 輸入
지출|expenditure|N|支出
비용|cost / expense|N|費用
예산|budget|N|豫算
현금자동입출금기|ATM|N
할인율|discount rate|N|割引率
정가|list price|N|定價
판매|sale / selling|N|販賣
구매|purchase|N|購買
구입|purchase|N|購入
영수증|receipt|N|領收證
보증|guarantee / warranty|N|保證
유상|paid / at a charge|N|有償
무상|free of charge|N|無償
반품|return of goods|N|返品
배송비|delivery fee|N|配送費
수수료|service charge / commission|N|手數料
품목|item / product category|N|品目
재고|inventory / stock|N|在庫
신상품|new product|N|新商品
중고|secondhand|N|中古
대형|large size|N|大型
중형|medium size|N|中型
소형|small size|N|小型
무료배송|free delivery|N
숙박|lodging / overnight stay|N|宿泊
숙박비|accommodation cost|N|宿泊費
예약번호|reservation number|N|豫約番號
예약자|person making a reservation|N|豫約者
객실번호|room number|N|客室番號
조식포함|breakfast included|Phrase
침구|bedding|N|寢具
객실정리|room housekeeping|N|客室整理
청소|cleaning|N|淸掃
세탁물|laundry|N|洗濯物
프런트|front desk|N
로비|lobby|N
카운터|counter|N
복도|hallway|N|複道
층수|number of floors|N|層數
객실요금|room rate|N|客室料金
수영장|swimming pool|N|水泳場
헬스장|gym|N
사우나|sauna|N
목욕탕|public bath|N|沐浴湯
찜질방|Korean sauna / bathhouse|N
온천|hot spring|N|溫泉
캠핑장|campground|N
텐트|tent|N
숙박시설|accommodation facilities|N|宿泊施設
시설|facility|N|施設
편의시설|amenities|N|便宜施設
영업일|business day|N|營業日
휴일|holiday / day off|N|休日
근무|work duty|N|勤務
근무시간|working hours|N|勤務時間
요일|day of week|N|曜日
날짜|date|N
년|year|N|年
연도|year|N|年度
월|month|N|月
주|week|N|週
하루|one day|N
이틀|two days|N
사흘|three days|N
나흘|four days|N
닷새|five days|N
한달|one month|N
한 달|one month|N
올해|this year|N
작년|last year|N|昨年
내년|next year|N|來年
지난주|last week|N
이번주|this week|N
다음주|next week|N
이번 달|this month|Phrase
지난달|last month|N
다음 달|next month|Phrase
시|hour / city / poem|N|時 / 市 / 詩
분|minute / person (honorific)|N|分 (minute)
초|second / candle|N|秒 (second)
새벽|dawn|N
낮|daytime|N
한밤중|middle of the night|N
정오|noon|N|正午
자정|midnight|N|子正
이른 아침|early morning|Phrase
기간|period / duration|N|期間
동안|during / for (duration)|N
순간|moment|N|瞬間
일정|schedule|N|日程
계획|plan|N|計劃
약속|promise / appointment|N|約束
기회|opportunity|N|機會
경험|experience|N|經驗
기억|memory|N|記憶
생각|thought|N
마음|mind / heart|N
기분|mood / feeling|N|氣分
감정|emotion|N|感情
행복|happiness|N|幸福
기쁨|joy|N
슬픔|sadness|N
화|anger / Tuesday (abbreviation)|N|火
걱정|worry|N
사랑|love|N
희망|hope|N|希望
꿈|dream|N
목표|goal|N|目標
성공|success|N|成功
실패|failure|N|失敗
이유|reason|N|理由
결과|result|N|結果
원인|cause|N|原因
방법|method|N|方法
과정|process|N|過程
상황|situation|N|狀況
상태|state / condition|N|狀態
관계|relationship|N|關係
관심|interest / concern|N|關心
필요|need|N|必要
가능|possibility / possible|N|可能
불가능|impossibility / impossible|N|不可能
의견|opinion|N|意見
결정|decision|N|決定
변화|change|N|變化
차이|difference|N|差異
비교|comparison|N|比較
문제점|problematic point|N|問題點
해결|solution / resolution|N|解決
도움|help|N
노력|effort|N|努力
실수|mistake|N|失手
연습|practice|N|練習
습관|habit|N|習慣
기회|chance|N|機會
약|medicine / approximately|N|藥 / 約
개|item counter / dog|N
명|person counter|N|名
마리|animal counter|N
대|vehicle / machine counter|N|臺
병|bottle / illness|N|病 (illness)
장|sheet / ticket counter|N|張
권|book counter|N|卷
번|time / occurrence / number|N|番
벌|set of clothes / bee|N
켤레|pair of shoes or socks|N
송이|flower / cluster counter|N
그루|tree counter|N
가지|kind / branch|N
킬로그램|kilogram|N
그램|gram|N
리터|liter|N
밀리리터|milliliter|N
미터|meter|N
센티미터|centimeter|N
킬로미터|kilometer|N
도|degree / province / also|N|度 / 道
퍼센트|percent|N
제로|zero|N
영|zero / spirit|N|零
공|zero / ball|N|空 (zero)
일|one / day / work|N|一 / 日
이|two / tooth / this|N|二 (two)
삼|three|N|三
사|four|N|四
오|five|N|五
육|six|N|六
칠|seven|N|七
팔|eight / arm|N|八 (eight)
구|nine / district|N|九 / 區
십|ten|N|十
백|hundred|N|百
천|thousand|N|千
만|ten thousand / only|N|萬
억|hundred million|N|億
조|trillion / group|N|兆 / 組
하나|one (native Korean)|N
둘|two (native Korean)|N
셋|three (native Korean)|N
넷|four (native Korean)|N
다섯|five (native Korean)|N
여섯|six (native Korean)|N
일곱|seven (native Korean)|N
여덟|eight (native Korean)|N
아홉|nine (native Korean)|N
열|ten (native Korean) / heat|N|熱 (heat)
스물|twenty (native Korean)|N
서른|thirty (native Korean)|N
마흔|forty (native Korean)|N
쉰|fifty (native Korean)|N
예순|sixty (native Korean)|N
일흔|seventy (native Korean)|N
여든|eighty (native Korean)|N
아흔|ninety (native Korean)|N
한|one (before a counter)|Det
두|two (before a counter)|Det
세|three (before a counter)|Det
네|four (before a counter) / yes|Det
스무|twenty (before a counter)|Det
은|topic particle (after consonant)|Particle
는|topic particle (after vowel)|Particle
이|subject particle (after consonant)|Particle
가|subject particle (after vowel)|Particle
을|object particle (after consonant)|Particle
를|object particle (after vowel)|Particle
에|at / to / on (particle)|Particle
에서|at / from (particle)|Particle
에게|to (someone)|Particle
한테|to (someone, colloquial)|Particle
께|to (someone, honorific)|Particle
의|of / possessive particle|Particle
와|and / with (after vowel)|Particle
과|and / with (after consonant)|Particle
하고|and / with (particle)|Particle
랑|and / with (after vowel)|Particle
이랑|and / with (after consonant)|Particle
로|by / toward (particle)|Particle
으로|by / toward (particle)|Particle
부터|from / starting at|Particle
까지|until / up to|Particle
만|only|Particle
도|also / even|Particle|度 / 道
보다|than (comparison particle)|Particle
처럼|like / as|Particle
마다|each / every|Particle
쯤|approximately / around|Particle
밖에|only (with negative verb)|Particle
이나|or / as many as (after consonant)|Particle
나|or / as many as (after vowel)|Particle
대로|according to / as|Particle
뿐|only / merely|Particle
입구|Entrance|N|入口
출구|Exit|N|出口
비상구|Emergency exit|N|非常口
주차|Parking|N|駐車
주차장|Car park|N|駐車場
주차금지|No parking|N|駐車禁止
무료주차|Free parking|N|無料駐車
유료주차|Paid parking|N|有料駐車
화장실|Toilet|N|化粧室
남자|Men / man|N|男子
여자|Women / woman|N|女子
무료|Free of charge|N|無料
유료|Paid / fee required|N|有料
입장료|Admission fee|N|入場料
입장권|Admission ticket|N|入場券
매표소|Ticket office|N|賣票所
영업시간|Opening hours|N|營業時間
휴무|Closed / day off|N|休務
식당|Restaurant|N|食堂
음식점|Restaurant|N|飮食店
한식|Korean food|N|韓食
중식|Chinese food|N|中食
일식|Japanese food|N|日食
해물|Seafood|N|海物
생수|Bottled water|N|生水
음료|Beverages|N|飮料
가격|Price|N|價格
계산|Payment / bill|N|計算
현금|Cash|N|現金
결제|Payment|N|決濟
포장|Takeaway / packaging|N|包裝
예약|Reservation|N|豫約
주문|Order|N|注文
매진|Sold out|N|賣盡
품절|Out of stock|N|品切
할인|Discount|N|割引
편의점|Convenience store|N|便宜店
시장|Market|N|市場
약국|Pharmacy|N|藥局
병원|Hospital / clinic|N|病院
경찰서|Police station|N|警察署
소방서|Fire station|N|消防署
응급실|Emergency room|N|應急室
안내|Information|N|案內
공항|Airport|N|空港
정류장|Stop / station|N|停留場
주유소|Fuel station|N|注油所
충전소|Charging station|N|充電所
도로|Road|N|道路
좌회전|Turn left|N|左回轉
우회전|Turn right|N|右回轉
직진|Go straight|N|直進
정지|Stop|N|停止
주의|Caution|N|注意
위험|Danger|N|危險
금지|Prohibited|N|禁止
출입금지|No entry|N|出入禁止
흡연|Smoking|N|吸煙
금연|No smoking|N|禁煙
해수욕장|Swimming beach|N|海水浴場
해변|Beach|N|海邊
산|Mountain|N|山
폭포|Waterfall|N|瀑布
공원|Park|N|公園
전망대|Viewpoint|N|展望臺
박물관|Museum|N|博物館
미술관|Art museum|N|美術館
수목원|Arboretum|N|樹木園
정원|Garden|N|庭園
숙소|Accommodation|N|宿所
객실|Guest room|N|客室
성인|Adult|N|成人
청소년|Youth|N|靑少年
유아|Infant / young child|N|幼兒
계단|Stairs|N|階段
층|Floor / storey|N|層
학교|School|N|學校
한국어|Korean language|N|韓國語
제주|Jeju|N|濟州
제주도|Jeju Island|N|濟州島
제주시|Jeju City|N|濟州市
서귀포|Seogwipo|N|西歸浦
한라산|Hallasan mountain|N|漢拏山
성산일출봉|Seongsan Ilchulbong|N|城山日出峰
동백|Camellia|N|冬柏
안전|Safety|N|安全
반납|Return|N|返納
대여|Rental|N|貸與
입장|Admission / entry|N|入場
퇴장|Exit / leave|N|退場
운영시간|Operating hours|N|運營時間
반려동물|Pet|N|伴侶動物
수영|Swimming|N|水泳
자전거|Bicycle|N|自轉車
전기차|Electric vehicle|N|電氣車
교통카드|Transit card|N|交通 (교통)
충전|Charging / top-up|N|充電
숙제|Homework|N|宿題
신문|Newspaper|N|新聞
연락처|Contact information|N|連絡處
전화|Telephone|N|電話
비밀번호|Password|N|秘密番號
도착|Arrival|N|到着
출발|Departure|N|出發
환승|Transfer|N|換乘
방향|Direction|N|方向
노선|Route|N|路線
시간표|Timetable|N|時間表
운전|Driving|N|運轉
운전면허|Driving licence|N|運轉免許
제한속도|Speed limit|N|制限速度
속도|Speed|N|速度
요금|Fee / fare|N|料金
공휴일|Public holiday|N|公休日
평일|Weekdays|N|平日
주말|Weekend|N|週末
오전|Morning / AM|N|午前
오후|Afternoon / PM|N|午後
온도|Temperature|N|溫度
채소|Vegetables|N|菜蔬
과일|Fruit|N
소금|Salt|N
설탕|Sugar|N|雪糖
녹차|Green tea|N|綠茶
원산지|Country of origin|N|原産地
기념품|Souvenir|N|紀念品
교환|Exchange|N|交換
환불|Refund|N|還拂
무인|Unstaffed / self-service|N|無人
문의|Inquiries|N|問議
전용|For exclusive use|N|專用
장애인|Person with disability|N|障碍人
수유실|Nursing room|N|授乳室
비상벨|Emergency bell|N|非常 (비상)
소화기|Fire extinguisher|N|消火器
긴급|Emergency / urgent|N|緊急
지도|Map|N|地圖
해안|Coast|N|海岸`;
export { baseVocabulary };
