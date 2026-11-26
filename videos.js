/* ============ 呢個係你日常唯一需要改嘅檔案 ============

   每條影片一個區塊。詞語每行寫一個，用「|」分隔，格式如下：

   時間 | 詞性 | 冠詞 | 德文 | 中文 | 例句

   - 時間：寫 0:19 或者秒數 19 都得
   - 詞性：用「名詞」「動詞」「形容詞」開頭先會歸入對應按鈕，其他會歸入「其他」
            例如：名詞・陰性　動詞片語　形容詞　副詞　慣用語
   - 冠詞：只有名詞先填 der / die / das，其他留空（保留兩個 | 之間嘅空位）
   - 例句：可以留空
   - 以 # 開頭嘅行會被忽略
   - 詞語入面唔好用「`」呢個符號

   加新詞語：喺 words 入面新增一行就得。
   加新影片：複製整個 { ... } 區塊，貼喺後面，中間用逗號隔開。
*/
const VIDEOS = [
  {
    id: "U8xKvBvXC14",
    title: "Tagesschau 中文 | 德國與另外四個歐盟國家計劃在盧旺達設立遣返中心 | 16.11.2026",
    topic: "新聞",
    words: `
0:05 | 動詞片語 | | über etw. verhandeln | 談判 | Sie verhandeln über einen neuen Vertrag.
0:07 | 名詞・中性 | das | Abschiebezentrum, tren | 遣返中心 | 由 Abschiebung「遣返、驅逐」與 Zentrum「中心」組成
0:10 | 固定時間搭配 | | ab kommendem Jahr | 從明年起 | 常見於新聞、商業或正式場合，意為「從即將到來的一年開始」
0:16 | 動詞 || ankündigen | 宣佈 | Die Firma hat neue Produkte angekündigt.
0:19 | 名詞・陰性 | die | Beratung, en | 磋商、協商、商量 | Nach einer langen Beratung haben wir eine Lösung gefunden.
0:23 | 名詞・陰性 | die | Menschenrechtslage,n | 人權狀況 | Die Vereinten Nationen äußerten große Besorgnis über die aktuelle Menschenrechtslage.
0:23 | 動詞 |  | verweisen auf (+ Akk.) | 指出 | Experten verweisen auf die Risiken des Klimawandels.
0:27 | 動詞片語 |  | festhalten an (+ Dat.) | 堅持（原則、計畫、想法等） | Man sollte nicht zu sehr an der Vergangenheit festhalten.
0:27 | 形容詞 |  | sogenannt | 所謂的 | Sie macht gerade eine sogenannte Digital-Detox-Woche.
0:32 | 形容詞 |  | selbsternannt | 自稱 | Die selbsternannte Regierung wird international nicht anerkannt.
0:32 | 固定動詞搭配 |  | Aufstellung nehmen | 就位、排列 | Die Soldaten nahmen vor dem Gebäude Aufstellung.
0:36 | 名詞・陽性 | der | Beschluss, "e | 決議 | Der Vorstand hat den Beschluss einstimmig angenommen.
0:53 | 形容詞 |  | gedacht für | 為……準備的、專門為了......| Das Buch ist für Kinder gedacht.
0:53 | 名詞・陽性 | der | Flüchtling, en | 難民 | Die Organisation sammelt Kleidung und Essen für die Flüchtlinge.
0:56 | 名詞・陽性 | der | Asylantrage, "e | 庇護申請 | Asyl：庇護、Antrag：請求； Ihr Asylantrag wurde leider abgelehnt.
0:59 | 動詞 |  | zurücknehmen | 拿回，在此引申為「重新接納」 | Die Firma hat den ehemaligen Mitarbeiter wieder zurückgenommen.
1:11 | 名詞・陰性 | die | Würde（無複數） | 尊嚴、體面 | Jeder Mensch hat das Recht auf ein Leben in Würde.
1:11 | 動詞 |  | behandeln | 對待 | Er behandelt mich wie ein Kind.
1:19 | 副詞 |  | vor allem | 尤其、特別、主要 | Die Besucher sind vor allem Studenten.
1:19 | 形容詞 |  | geltend | 現行的 | Nach geltendem Recht ist das verboten.
1:19 | 動詞 |  | durchsetzen | 貫徹、落實（語氣較強硬） | Die Regierung will das neue Gesetz schnell durchsetzen.
1:25 | 名詞・陰性 | die | Rückkehr（無複數）| 返回；在此語境下為中性總稱，可指自願返回，也常在政策中委婉指代遣返 | Der Sportler feiert heute seine Rückkehr auf das Spielfeld.
1:25 | 動詞片語 |  | sorgen für (+ Akk.）| 確保、保證、使……得以實現 | Der Lehrer sorgt für Ruhe im Klassenzimmer.
1:34 | 動詞片語 |  | jdn. (Akk.) von etw. (Dat.) abhalten| 阻止某人做某事／勸阻某人 | Der Lärm auf der Straße hält mich vom Lernen ab.
1:40 | 動詞 |  | schicken| 發送;傳遞 | Er hat mir über einen Freund eine Botschaft geschickt.
1:47 | 副詞 |  | bereits | 已經 | Ich habe bereits gegessen.
1:47 | 形容詞 |  | gesamt | 總共、完整 | Die gesamte Familie kommt am Wochenende zu Besuch.
1:47 | 名詞・中性 | das | Verfahren, - | 方法、流程、程序 | Wir haben ein neues Verfahren entwickelt, um Energie zu sparen.
1:49 | 動詞 |  | durchlaufen | 經歷、走過（不可分動詞）；穿過、跑過（可分動詞） | Er hat eine schwere Zeit durchlaufen.
1:56 | 動詞 |  | durchführen | 進行、實施、執行 | Die Wissenschaftler führen ein Experiment durch.
2:09 | 動詞 |  | eintreffen | 抵達 | Die Pakete sind schon eingetroffen.
2:09 | 慣用語 |  | ist noch offen | 「目前仍是開放的」，常引申為「尚未確定、還沒有定案、仍是未知數」| Es ist noch offen, wann wir fahren.
2:12 | 動詞 |  | bereitstehen | 待命、準備就緒、隨時可用 | Die Ärzte stehen im Notfall sofort bereit.
2:12 | 名詞・陰性 | die | Einrichtung, en | 機構、單位、設施 | Alle öffentlichen Einrichtungen sind heute geschlossen.
2:18 | 動詞片語 |  | sich (Dat.) etw. (Akk.) von jmdn. erhoffen | 指望從某人那裡得到某事 | Ich erhoffe mir viel von dem neuen Chef.
2:18 | 名詞・中性 | das | Wohlwollen | 善意、好感 | Er hat sich durch sein Verhalten ihr Wohlwohllen verscherzt.
2:25 | 副詞 | | durchaus | 完全、相當、必定 | Der Film war durchaus sehenswert.
2:25 | 動詞片語 | | jmdn./etwas (DAT) gegenüberstehen | 對……抱持（某種）態度、看待 | Viele Menschen stehen der neuen Technologie skeptish gegenüber.
2:27 | 動詞 | der/die | Geflüchtete,n | 難民; 與Flüchtlinge的差別：前者較被動和弱勢，且文法上為陽性，難以直接表達女性。後者強調「曾經歷逃亡這個動作的人」，語氣較為客觀、尊重，且複數形式自然涵蓋了所有性別) | Viele Geflüchteten suchen Schutz in Europa. 
2:29 | 動詞 | | aufnehmen | 接收、錄取、收留 | Er wurde an der Universität aufgenommen.
2:37 | 副詞 | | schließlich | 最終、終於、最後 | Er ist schließlich angekommen.
2:45 | 慣用語 | | mit Blick auf + AKK | 考慮到、鑑於、針對（這裡為抽象引申用法）;Blick 眼 ,引申為「著眼於。。。」 | Die Firma ist mit Blick auf die aktuellen Zahlen optimitish. 

`
  }
];
