// Rows: dictionary form|casual form|English|POS|optional Hanja.
// The dictionary engine derives inflections from these ordered rows.
const predicateVocabulary = `하다|해|do|V
있다|있어|exist / have|A
없다|없어|not exist / not have|A
되다|돼|become / be possible|V
가다|가|go|V
오다|와|come|V
먹다|먹어|eat|V
마시다|마셔|drink|V
보다|봐|see / watch|V
듣다|들어|hear / listen|V
말하다|말해|speak / say|V
읽다|읽어|read|V
쓰다|써|write / use / wear (on head)|V
배우다|배워|learn|V
가르치다|가르쳐|teach|V
알다|알아|know|V
모르다|몰라|not know|V
생각하다|생각해|think|V
믿다|믿어|believe|V
느끼다|느껴|feel|V
만나다|만나|meet|V
헤어지다|헤어져|part / break up|V
주다|줘|give|V
받다|받아|receive|V
사다|사|buy|V
팔다|팔아|sell|V
살다|살아|live|V
죽다|죽어|die|V
태어나다|태어나|be born|V
자다|자|sleep|V
일어나다|일어나|get up / occur|V
깨다|깨|wake / break|V
깨우다|깨워|wake someone up|V
앉다|앉아|sit|V
서다|서|stand|V
눕다|누워|lie down|V
걷다|걸어|walk|V
뛰다|뛰어|run / jump|V
달리다|달려|run|V
타다|타|ride / burn|V
내리다|내려|get off / descend|V
올라가다|올라가|go up|V
내려가다|내려가|go down|V
올라오다|올라와|come up|V
내려오다|내려와|come down|V
들어가다|들어가|enter|V
들어오다|들어와|come in|V
나가다|나가|go out|V
나오다|나와|come out|V
돌아가다|돌아가|return / go back|V
돌아오다|돌아와|come back|V
떠나다|떠나|leave / depart|V
도착하다|도착해|arrive|V|到着
출발하다|출발해|depart|V|出發
기다리다|기다려|wait|V
멈추다|멈춰|stop|V
움직이다|움직여|move|V
지나다|지나|pass|V
지나가다|지나가|pass by|V
건너다|건너|cross|V
따라가다|따라가|follow|V
따라오다|따라와|come along|V
데려가다|데려가|take someone along|V
데려오다|데려와|bring someone along|V
가져가다|가져가|take something|V
가져오다|가져와|bring something|V
찾다|찾아|find / look for / visit|V
잃다|잃어|lose|V
잃어버리다|잃어버려|lose / misplace|V
놓다|놔|put down / release|V
넣다|넣어|put in|V
빼다|빼|take out / subtract|V
꺼내다|꺼내|take out|V
올리다|올려|raise / upload|V
들다|들어|lift / hold|V
들이다|들여|bring in / spend|V
잡다|잡아|catch / hold|V
놓치다|놓쳐|miss / lose grip|V
던지다|던져|throw|V
받아들이다|받아들여|accept|V
밀다|밀어|push|V
당기다|당겨|pull|V
열다|열어|open|V
닫다|닫아|close|V
잠그다|잠가|lock / fasten|V
풀다|풀어|untie / solve|V
켜다|켜|turn on|V
끄다|꺼|turn off|V
누르다|눌러|press|V
돌리다|돌려|turn / rotate|V
돌다|돌아|turn / go around|V
고르다|골라|choose|V
선택하다|선택해|choose|V|選擇
바꾸다|바꿔|change / exchange|V
바뀌다|바뀌어|change / be changed|V
고치다|고쳐|repair / correct|V
만들다|만들어|make|V
짓다|지어|build / compose|V
부수다|부숴|break / destroy|V
자르다|잘라|cut|V
썰다|썰어|slice|V
깎다|깎아|peel / shave / reduce|V
찢다|찢어|tear|V
붙이다|붙여|attach / stick|V
붙다|붙어|stick / pass (exam)|V
떼다|떼어|detach / remove|V
떨어지다|떨어져|fall / be separated|V
깨지다|깨져|break / be broken|V
부러지다|부러져|snap / break|V
섞다|섞어|mix|V
흔들다|흔들어|shake|V
흔들리다|흔들려|shake / sway|V
씻다|씻어|wash|V
닦다|닦아|wipe / brush|V
빨다|빨아|wash clothes / suck|V
청소하다|청소해|clean|V|淸掃
세탁하다|세탁해|do laundry|V|洗濯
정리하다|정리해|tidy / organize|V|整理
버리다|버려|throw away|V
비우다|비워|empty|V
채우다|채워|fill|V
입다|입어|wear clothes|V
벗다|벗어|take off clothes|V
신다|신어|wear shoes|V
끼다|껴|put on / be stuck|V
갈아입다|갈아입어|change clothes|V
꾸미다|꾸며|decorate / make up|V
씹다|씹어|chew|V
삼키다|삼켜|swallow|V
끓이다|끓여|boil something|V
끓다|끓어|boil|V
굽다|구워|grill / bake|V
튀기다|튀겨|fry|V
볶다|볶아|stir-fry|V
삶다|삶아|boil / cook in water|V
찌다|쪄|steam / gain weight|V
익다|익어|ripen / be cooked|V
익히다|익혀|cook / master|V
데우다|데워|warm up|V
식히다|식혀|cool down|V
식다|식어|cool down|V
녹다|녹아|melt|V
녹이다|녹여|melt something|V
얼다|얼어|freeze|V
얼리다|얼려|freeze something|V
요리하다|요리해|cook|V|料理
주문하다|주문해|order|V|注文
계산하다|계산해|calculate / pay|V|計算
결제하다|결제해|pay / settle payment|V|決濟
예약하다|예약해|reserve / book|V|豫約
취소하다|취소해|cancel|V|取消
확인하다|확인해|confirm / check|V|確認
포장하다|포장해|pack / wrap|V|包裝
배달하다|배달해|deliver|V|配達
구매하다|구매해|purchase|V|購買
구입하다|구입해|purchase|V|購入
판매하다|판매해|sell|V|販賣
교환하다|교환해|exchange|V|交換
환불하다|환불해|refund|V|還拂
반납하다|반납해|return an item|V|返納
빌리다|빌려|borrow / rent|V
빌려주다|빌려줘|lend|V
갚다|갚아|repay|V
벌다|벌어|earn|V
모으다|모아|collect / save|V
모이다|모여|gather|V
저축하다|저축해|save money|V|貯蓄
투자하다|투자해|invest|V|投資
보내다|보내|send / spend time|V
부치다|부쳐|send / pan-fry|V
전하다|전해|convey / transmit|V|傳
전화하다|전화해|telephone / call|V|電話
연락하다|연락해|contact|V|連絡
물어보다|물어봐|ask|V
묻다|물어|ask|V
질문하다|질문해|ask a question|V|質問
대답하다|대답해|answer|V|對答
답하다|답해|reply|V|答
설명하다|설명해|explain|V|說明
소개하다|소개해|introduce|V|紹介
이야기하다|이야기해|talk / tell a story|V
대화하다|대화해|converse|V|對話
부르다|불러|call / sing|V
노래하다|노래해|sing|V
웃다|웃어|laugh / smile|V
울다|울어|cry|V
소리치다|소리쳐|shout|V
외치다|외쳐|shout / cry out|V
속삭이다|속삭여|whisper|V
약속하다|약속해|promise / make an appointment|V|約束
부탁하다|부탁해|ask a favor|V|付託
도와주다|도와줘|help someone|V
돕다|도와|help|V
감사하다|감사해|thank / appreciate|V|感謝
사과하다|사과해|apologize|V|謝過
축하하다|축하해|congratulate|V|祝賀
환영하다|환영해|welcome|V|歡迎
인사하다|인사해|greet|V|人事
사랑하다|사랑해|love|V
좋아하다|좋아해|like|V
싫어하다|싫어해|dislike|V
원하다|원해|want|V|願
바라다|바라|hope / wish|V
기대하다|기대해|expect / look forward to|V|期待
걱정하다|걱정해|worry|V
화내다|화내|get angry|V
놀라다|놀라|be surprised|V
즐기다|즐겨|enjoy|V
놀다|놀아|play / hang out|V
쉬다|쉬어|rest|V
여행하다|여행해|travel|V|旅行
구경하다|구경해|look around / sightsee|V
방문하다|방문해|visit|V|訪問
관람하다|관람해|view / watch|V|觀覽
경험하다|경험해|experience|V|經驗
체험하다|체험해|experience firsthand|V|體驗
운동하다|운동해|exercise|V|運動
수영하다|수영해|swim|V|水泳
산책하다|산책해|take a walk|V|散策
등산하다|등산해|hike|V|登山
운전하다|운전해|drive|V|運轉
공부하다|공부해|study|V|工夫
연습하다|연습해|practice|V|練習
복습하다|복습해|review a lesson|V|復習
예습하다|예습해|prepare for a lesson|V|豫習
외우다|외워|memorize|V
기억하다|기억해|remember|V|記憶
잊다|잊어|forget|V
잊어버리다|잊어버려|forget|V
이해하다|이해해|understand|V|理解
번역하다|번역해|translate|V|飜譯
발음하다|발음해|pronounce|V|發音
검색하다|검색해|search|V|檢索
입력하다|입력해|enter / input|V|入力
출력하다|출력해|output / print|V|出力
저장하다|저장해|save / store|V|貯藏
삭제하다|삭제해|delete|V|削除
설치하다|설치해|install|V|設置
실행하다|실행해|execute / run|V|實行
사용하다|사용해|use|V|使用
이용하다|이용해|use / utilize|V|利用
연결하다|연결해|connect|V|連結
충전하다|충전해|charge / recharge|V|充電
촬영하다|촬영해|film / photograph|V|撮影
찍다|찍어|take (photo) / stamp|V
그리다|그려|draw / miss someone|V
색칠하다|색칠해|color / paint|V|色漆
인쇄하다|인쇄해|print|V|印刷
복사하다|복사해|copy|V|複寫
수정하다|수정해|modify / correct|V|修正
편집하다|편집해|edit|V|編輯
시작하다|시작해|start|V|始作
끝나다|끝나|end / finish|V
끝내다|끝내|finish something|V
마치다|마쳐|finish|V
완료하다|완료해|complete|V|完了
계속하다|계속해|continue|V|繼續
그만두다|그만둬|quit|V
준비하다|준비해|prepare|V|準備
계획하다|계획해|plan|V|計劃
결정하다|결정해|decide|V|決定
정하다|정해|determine / decide|V|定
시도하다|시도해|attempt|V|試圖
노력하다|노력해|make an effort|V|努力
성공하다|성공해|succeed|V|成功
실패하다|실패해|fail|V|失敗
해결하다|해결해|solve|V|解決
검토하다|검토해|review / examine|V|檢討
조사하다|조사해|investigate / survey|V|調査
연구하다|연구해|research|V|硏究
개발하다|개발해|develop|V|開發
발견하다|발견해|discover|V|發見
발명하다|발명해|invent|V|發明
비교하다|비교해|compare|V|比較
분석하다|분석해|analyze|V|分析
측정하다|측정해|measure|V|測定
예상하다|예상해|expect / predict|V|豫想
예측하다|예측해|predict|V|豫測
증가하다|증가해|increase|V|增加
감소하다|감소해|decrease|V|減少
늘다|늘어|increase / improve|V
늘리다|늘려|increase something|V
줄다|줄어|decrease|V
줄이다|줄여|reduce|V
변하다|변해|change|V|變
변경하다|변경해|change / modify|V|變更
성장하다|성장해|grow|V|成長
발전하다|발전해|develop / advance|V|發展
개선하다|개선해|improve|V|改善
유지하다|유지해|maintain|V|維持
관리하다|관리해|manage|V|管理
운영하다|운영해|operate|V|運營
일하다|일해|work|V
근무하다|근무해|work / be on duty|V|勤務
출근하다|출근해|go to work|V|出勤
퇴근하다|퇴근해|leave work|V|退勤
취업하다|취업해|get a job|V|就業
퇴직하다|퇴직해|retire / leave a job|V|退職
회의하다|회의해|hold a meeting|V|會議
보고하다|보고해|report|V|報告
제출하다|제출해|submit|V|提出
지원하다|지원해|support / apply|V|支援 / 志願
신청하다|신청해|apply / request|V|申請
등록하다|등록해|register|V|登錄
참가하다|참가해|participate|V|參加
참석하다|참석해|attend|V|參席
가입하다|가입해|join / subscribe|V|加入
탈퇴하다|탈퇴해|withdraw membership|V|脫退
허락하다|허락해|permit|V|許諾
금지하다|금지해|prohibit|V|禁止
거절하다|거절해|refuse|V|拒絶
동의하다|동의해|agree|V|同意
반대하다|반대해|oppose|V|反對
찬성하다|찬성해|agree / support|V|贊成
추천하다|추천해|recommend|V|推薦
제안하다|제안해|suggest|V|提案
요청하다|요청해|request|V|要請
요구하다|요구해|demand|V|要求
신고하다|신고해|report / notify|V|申告
주의하다|주의해|be careful|V|注意
조심하다|조심해|be careful|V|操心
피하다|피해|avoid|V|避
지키다|지켜|protect / keep (a promise)|V
보호하다|보호해|protect|V|保護
구하다|구해|seek / save / obtain|V|求 / 救
구경하다|구경해|sightsee / look around|V
싸우다|싸워|fight|V
이기다|이겨|win|V
지다|져|lose / set (sun)|V
물다|물어|bite|V
다치다|다쳐|get hurt|V
치료하다|치료해|treat medically|V|治療
검사하다|검사해|inspect / test|V|檢査
진찰하다|진찰해|examine medically|V|診察
회복하다|회복해|recover|V|回復
낫다|나아|recover / get better|V
기침하다|기침해|cough|V
숨쉬다|숨쉬어|breathe|V
쉬다|쉬어|rest|V
살리다|살려|save a life / revive|V
키우다|키워|raise / grow something|V
자라다|자라|grow|V
심다|심어|plant|V
피다|피어|bloom|V
시들다|시들어|wither|V
기르다|길러|raise / cultivate|V
먹이다|먹여|feed|V
사육하다|사육해|raise animals|V|飼育
날다|날아|fly|V
흐르다|흘러|flow|V
흘리다|흘려|spill / shed|V
불다|불어|blow|V
내리다|내려|descend / fall (rain)|V
쏟다|쏟아|pour / spill|V
쌓다|쌓아|pile up|V
쌓이다|쌓여|accumulate|V
덮다|덮어|cover|V
덮이다|덮여|be covered|V
빛나다|빛나|shine|V
비추다|비춰|shine on / illuminate|V
나타나다|나타나|appear|V
사라지다|사라져|disappear|V
발생하다|발생해|occur|V|發生
존재하다|존재해|exist|V|存在
포함하다|포함해|include|V|包含
제외하다|제외해|exclude|V|除外
나누다|나눠|divide / share|V
합치다|합쳐|combine|V
더하다|더해|add|V
곱하다|곱해|multiply|V
나뉘다|나뉘어|be divided|V
세다|세어|count|V
재다|재어|measure|V
기록하다|기록해|record|V|記錄
보관하다|보관해|store / keep|V|保管
정돈하다|정돈해|put in order|V|整頓
분리하다|분리해|separate|V|分離
분류하다|분류해|classify|V|分類
재활용하다|재활용해|recycle|V|再活用
수리하다|수리해|repair|V|修理
점검하다|점검해|inspect|V|點檢
교체하다|교체해|replace|V|交替
조립하다|조립해|assemble|V|組立
분해하다|분해해|disassemble / decompose|V|分解
장착하다|장착해|mount / install|V|裝着
작동하다|작동해|operate / function|V|作動
정지하다|정지해|stop|V|停止
제어하다|제어해|control|V|制御
조절하다|조절해|adjust / regulate|V|調節
조작하다|조작해|operate / manipulate|V|操作
가동하다|가동해|operate machinery|V|稼動
이동하다|이동해|move / relocate|V|移動
이사하다|이사해|move house|V|移徙
통과하다|통과해|pass through|V|通過
탑승하다|탑승해|board|V|搭乘
환승하다|환승해|transfer vehicles|V|換乘
주차하다|주차해|park|V|駐車
입국하다|입국해|enter a country|V|入國
출국하다|출국해|leave a country|V|出國
출입하다|출입해|enter and exit|V|出入
입장하다|입장해|enter / be admitted|V|入場
퇴장하다|퇴장해|exit / leave|V|退場
대피하다|대피해|evacuate|V|待避
신뢰하다|신뢰해|trust|V|信賴
존중하다|존중해|respect|V|尊重
존경하다|존경해|respect / admire|V|尊敬
용서하다|용서해|forgive|V|容恕
응원하다|응원해|cheer for|V|應援
격려하다|격려해|encourage|V|激勵
만족하다|만족해|be satisfied|V|滿足
감동하다|감동해|be moved|V|感動
후회하다|후회해|regret|V|後悔
고민하다|고민해|ponder / worry|V|苦悶
상상하다|상상해|imagine|V|想像
꿈꾸다|꿈꿔|dream|V
기뻐하다|기뻐해|be glad|V
슬퍼하다|슬퍼해|be sad|V
부러워하다|부러워해|envy|V
무서워하다|무서워해|fear|V
두려워하다|두려워해|be afraid|V
참다|참아|endure / suppress|V
견디다|견뎌|endure|V
참석하다|참석해|attend|V|參席
발표하다|발표해|announce / present|V|發表
토론하다|토론해|discuss / debate|V|討論
협력하다|협력해|cooperate|V|協力
경쟁하다|경쟁해|compete|V|競爭
결혼하다|결혼해|marry|V|結婚
이혼하다|이혼해|divorce|V|離婚
졸업하다|졸업해|graduate|V|卒業
입학하다|입학해|enter a school|V|入學
합격하다|합격해|pass (exam)|V|合格
불합격하다|불합격해|fail (exam)|V|不合格
좋다|좋아|be good|A
나쁘다|나빠|be bad|A
크다|커|be big|A
작다|작아|be small|A
많다|많아|be many / much|A
적다|적어|be few / little|A
길다|길어|be long|A
짧다|짧아|be short|A
높다|높아|be high|A
낮다|낮아|be low|A
넓다|넓어|be wide|A
좁다|좁아|be narrow|A
깊다|깊어|be deep|A
얕다|얕아|be shallow|A
두껍다|두꺼워|be thick|A
얇다|얇아|be thin|A
무겁다|무거워|be heavy|A
가볍다|가벼워|be light|A
빠르다|빨라|be fast|A
느리다|느려|be slow|A
가깝다|가까워|be near|A
멀다|멀어|be far|A
쉽다|쉬워|be easy|A
어렵다|어려워|be difficult|A
복잡하다|복잡해|be complicated|A|複雜
간단하다|간단해|be simple|A|簡單
편하다|편해|be comfortable|A|便
불편하다|불편해|be uncomfortable|A|不便
편리하다|편리해|be convenient|A|便利
불리하다|불리해|be disadvantageous|A|不利
유리하다|유리해|be advantageous|A|有利
예쁘다|예뻐|be pretty|A
아름답다|아름다워|be beautiful|A
귀엽다|귀여워|be cute|A
멋있다|멋있어|be cool / stylish|A
잘생기다|잘생겨|be handsome|V
못생기다|못생겨|be unattractive|V
새롭다|새로워|be new|A
낡다|낡아|be old / worn|A
오래되다|오래돼|be old / long-standing|A
젊다|젊어|be young|A
어리다|어려|be young|A
늙다|늙어|grow old|V
건강하다|건강해|be healthy|A|健康
아프다|아파|be sick / hurt|A
피곤하다|피곤해|be tired|A|疲困
졸리다|졸려|be sleepy|A
배고프다|배고파|be hungry|A
배부르다|배불러|be full|A
목마르다|목말라|be thirsty|A
맛있다|맛있어|be delicious|A
맛없다|맛없어|be tasteless|A
달다|달아|be sweet|A
짜다|짜|be salty|A
맵다|매워|be spicy|A
시다|셔|be sour|A
쓰다|써|be bitter|A
싱겁다|싱거워|be bland|A
고소하다|고소해|be nutty / savory|A
부드럽다|부드러워|be soft / smooth|A
딱딱하다|딱딱해|be hard / stiff|A
질기다|질겨|be tough / chewy|A
바삭하다|바삭해|be crispy|A
신선하다|신선해|be fresh|A|新鮮
뜨겁다|뜨거워|be hot (to touch)|A
차갑다|차가워|be cold (to touch)|A
덥다|더워|be hot (weather)|A
춥다|추워|be cold (weather)|A
따뜻하다|따뜻해|be warm|A
시원하다|시원해|be cool / refreshing|A
선선하다|선선해|be pleasantly cool|A
습하다|습해|be humid|A|濕
건조하다|건조해|be dry|A|乾燥
촉촉하다|촉촉해|be moist|A
젖다|젖어|get wet|V
마르다|말라|dry / become thin|V
맑다|맑아|be clear|A
흐리다|흐려|be cloudy / blurry|A
밝다|밝아|be bright|A
어둡다|어두워|be dark|A
깨끗하다|깨끗해|be clean|A
더럽다|더러워|be dirty|A
조용하다|조용해|be quiet|A
시끄럽다|시끄러워|be noisy|A
한적하다|한적해|be peaceful / uncrowded|A|閑寂
붐비다|붐벼|be crowded|V
바쁘다|바빠|be busy|A
한가하다|한가해|be free / unoccupied|A|閑暇
재미있다|재미있어|be interesting / fun|A
재미없다|재미없어|be boring|A
지루하다|지루해|be boring / tedious|A
심심하다|심심해|be bored|A
행복하다|행복해|be happy|A|幸福
즐겁다|즐거워|be enjoyable / happy|A
기쁘다|기뻐|be glad|A
슬프다|슬퍼|be sad|A
외롭다|외로워|be lonely|A
무섭다|무서워|be scary / afraid|A
두렵다|두려워|be afraid|A
부럽다|부러워|be envious|A
부끄럽다|부끄러워|be embarrassed / ashamed|A
미안하다|미안해|be sorry|A|未安
죄송하다|죄송해|be sorry (polite)|A|罪悚
고맙다|고마워|be grateful|A
괜찮다|괜찮아|be okay|A
싫다|싫어|be disliked / undesirable|A
궁금하다|궁금해|be curious|A
필요하다|필요해|be necessary|A|必要
중요하다|중요해|be important|A|重要
가능하다|가능해|be possible|A|可能
불가능하다|불가능해|be impossible|A|不可能
충분하다|충분해|be sufficient|A|充分
부족하다|부족해|be insufficient|A|不足
안전하다|안전해|be safe|A|安全
위험하다|위험해|be dangerous|A|危險
정확하다|정확해|be accurate|A|正確
확실하다|확실해|be certain|A|確實
분명하다|분명해|be clear / definite|A|分明
애매하다|애매해|be ambiguous|A|曖昧
이상하다|이상해|be strange|A|異常
특별하다|특별해|be special|A|特別
평범하다|평범해|be ordinary|A|平凡
흔하다|흔해|be common|A
드물다|드물어|be rare|A
다르다|달라|be different|A
같다|같아|be same / seem|A
비슷하다|비슷해|be similar|A
맞다|맞아|be correct / fit|V
틀리다|틀려|be wrong|V
옳다|옳아|be right|A
그렇다|그래|be so / like that|A
이렇다|이래|be like this|A
저렇다|저래|be like that over there|A
어떻다|어때|be how / be what kind|A
비싸다|비싸|be expensive|A
싸다|싸|be cheap|A
값싸다|값싸|be inexpensive|A
유명하다|유명해|be famous|A|有名
친절하다|친절해|be kind|A|親切
불친절하다|불친절해|be unkind|A|不親切
똑똑하다|똑똑해|be smart|A
멍청하다|멍청해|be foolish|A
착하다|착해|be kind / good-natured|A
강하다|강해|be strong|A|强
약하다|약해|be weak|A|弱
단단하다|단단해|be firm / solid|A
튼튼하다|튼튼해|be sturdy / strong|A
유연하다|유연해|be flexible|A|柔軟
평평하다|평평해|be flat|A|平平
둥글다|둥글어|be round|A
네모나다|네모나|be square|A
빨갛다|빨개|be red|A
파랗다|파래|be blue|A
노랗다|노래|be yellow|A
하얗다|하얘|be white|A
까맣다|까매|be black|A
희다|희어|be white|A
검다|검어|be black|A
가득하다|가득해|be full|A
비다|비어|be empty|V
부유하다|부유해|be wealthy|A|富裕
가난하다|가난해|be poor|A
성실하다|성실해|be sincere / diligent|A|誠實
게으르다|게을러|be lazy|A
급하다|급해|be urgent|A|急
느긋하다|느긋해|be relaxed|A
늦다|늦어|be late|A
이르다|일러|be early|A
익숙하다|익숙해|be familiar|A
낯설다|낯설어|be unfamiliar|A
솔직하다|솔직해|be honest|A|率直
정직하다|정직해|be honest|A|正直
용감하다|용감해|be brave|A|勇敢
신중하다|신중해|be prudent|A|愼重
만족스럽다|만족스러워|be satisfactory|A|滿足
자연스럽다|자연스러워|be natural|A|自然
적당하다|적당해|be appropriate / moderate|A|適當
적절하다|적절해|be suitable|A|適切
심각하다|심각해|be serious|A|深刻
간편하다|간편해|be simple and convenient|A|簡便
쾌적하다|쾌적해|be pleasant / comfortable|A|快適
쓸모없다|쓸모없어|be useless|A
유용하다|유용해|be useful|A|有用
유효하다|유효해|be valid / effective|A|有效`;
export { predicateVocabulary };
