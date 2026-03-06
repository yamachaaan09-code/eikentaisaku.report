const passages = [
  {
    id: "eiken-lib",
    exam: "Eiken",
    title: "Community Libraries",
    text: "Community libraries are undergoing a quiet transformation. Once defined by shelves of printed books, many now offer digital lending, coworking spaces, and workshops for local residents. Supporters argue that these changes keep libraries relevant in an era of online information. Critics worry that the traditional mission—preserving and providing access to physical collections—may be diluted. Yet surveys show that communities still value the library as a shared, neutral space. The debate, therefore, is less about books versus technology and more about how public institutions adapt without losing their core identity.",
    jp: "地域の図書館は静かな変革を遂げている。かつては紙の本の棚で定義されていたが、今ではデジタル貸出、コワーキングスペース、地域住民向けのワークショップを提供するところが多い。支持者は、こうした変化がオンライン情報時代において図書館の存在意義を保つと主張する。批判者は、伝統的な使命――物理的な蔵書の保存と提供――が薄まるのではないかと懸念する。しかし調査によれば、地域社会は図書館を共有される中立的な空間として依然重視している。したがって論点は本とテクノロジーの対立ではなく、公的機関が核心的なアイデンティティを失わずにどう適応するかにある。"
  },
  {
    id: "toeic-visitor",
    exam: "TOEIC",
    title: "Visitor Policy Memo",
    text: "To: All Staff\nSubject: New Visitor Policy\n\nBeginning April 15, all visitors must check in at the front desk and receive a temporary badge. Employees are asked to notify the receptionist in advance when expecting guests. This change is intended to improve building security and streamline entry during peak hours. Visitors without a badge will not be allowed past the lobby. If you have questions, please contact the Facilities Office.",
    jp: "宛先: 全スタッフ\n件名: 新しい来訪者ポリシー\n\n4月15日より、すべての来訪者はフロントでチェックインし、一時的な入館バッジを受け取る必要があります。来客がある場合は事前に受付へ連絡してください。この変更は建物のセキュリティ向上と、混雑時間帯の入館手続きを円滑化することを目的としています。バッジのない来訪者はロビーより先へ進めません。質問がある場合は施設管理室までご連絡ください。"
  },
  {
    id: "toefl-polar",
    exam: "TOEFL",
    title: "Polar Exploration",
    text: "In the early days of polar exploration, expeditions often relied on assumptions drawn from limited observations. As technology improved, researchers began to measure ice thickness, ocean salinity, and atmospheric patterns with greater precision. This shift transformed polar science from speculative narrative to data-driven inquiry. However, the new measurements also revealed complex feedback loops between sea ice and global climate. As a result, modern models must account for interactions that earlier explorers could not even have imagined.",
    jp: "極地探検の初期には、探検隊は限られた観測から得られた仮定に頼ることが多かった。技術の進歩により、研究者は氷の厚さ、海水の塩分、気象パターンをより正確に測定できるようになった。この変化により、極地科学は推測的な物語からデータ主導の探究へと変貌した。しかし新しい測定は、海氷と地球規模の気候の間に複雑なフィードバック・ループが存在することも明らかにした。その結果、現代のモデルは、初期の探検家には想像もできなかった相互作用を考慮しなければならない。"
  },
  {
    id: "gtec-context",
    exam: "GTEC",
    title: "Learning Vocabulary",
    text: "Many students believe that memorizing vocabulary is the fastest way to improve their English. While memorization is useful, research shows that words are remembered more effectively when they are learned in context. Reading short articles, listening to podcasts, or watching videos can help learners see how words are actually used. This exposure builds both understanding and confidence, making it easier to recall vocabulary in real conversations.",
    jp: "多くの学生は、語彙を暗記するのが英語力を伸ばす最速の方法だと考える。暗記は役に立つが、研究によれば単語は文脈の中で学ぶほうがより効果的に記憶される。短い記事を読んだり、ポッドキャストを聞いたり、動画を見たりすると、単語が実際にどう使われるかが分かる。このような接触は理解と自信の両方を高め、実際の会話で語彙を思い出しやすくする。"
  },
  {
    id: "ielts-remote",
    exam: "IELTS",
    title: "Remote Work and Creativity",
    text: "While remote work is often praised for flexibility, its impact on creativity is contested. Some managers argue that spontaneous encounters in shared offices spark ideas that cannot be scheduled. Others counter that deep work requires uninterrupted time, which remote arrangements provide more consistently. Studies suggest that the outcome depends largely on task type: routine work benefits from quiet focus, whereas innovative problem-solving may thrive on collaboration. Consequently, many organizations are adopting hybrid models rather than choosing a single approach.",
    jp: "リモートワークは柔軟性の面で評価されがちだが、創造性への影響は議論が分かれる。共有オフィスでの偶発的な出会いが、予定できないアイデアを生むと主張する管理職もいる。一方で、深い集中には途切れない時間が必要であり、リモートの方が一貫してそれを提供できるという反論もある。研究では、結果は仕事の種類に大きく依存すると示されている。つまり、定型業務は静かな集中から利益を得る一方、革新的な問題解決は協働によって促進される可能性がある。結果として、多くの組織が単一の方法に決めるのではなく、ハイブリッド型を採用している。"
  }
];

const baseQuestions = [
  // EIKEN 20
  {
    id: "e1",
    exam: "Eiken",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "The company plans to ______ its operations into Southeast Asia next year.",
    choices: ["expand", "conceal", "abandon", "inherit"],
    answer: 0,
    explanation: "事業を拡大する文脈なので expand が適切。"
  },
  {
    id: "e2",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The minister’s comments were widely regarded as ______ and insensitive.",
    choices: ["tactless", "benevolent", "coherent", "modest"],
    answer: 0,
    explanation: "insensitive に対応するのは tactless。"
  },
  {
    id: "e3",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The researcher’s conclusions were based on ______ evidence.",
    choices: ["anecdotal", "marginal", "robust", "random"],
    answer: 2,
    explanation: "確かな証拠は robust evidence。"
  },
  {
    id: "e4",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The city’s plan to reduce emissions is ______ by budget limitations.",
    choices: ["constrained", "enhanced", "clarified", "rewarded"],
    answer: 0,
    explanation: "予算制約で計画が制限される。"
  },
  {
    id: "e5",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The judge’s decision set an important ______ for similar cases.",
    choices: ["precedent", "obstacle", "residue", "narrative"],
    answer: 0,
    explanation: "裁判では precedent（先例）が定型。"
  },
  {
    id: "e6",
    exam: "Eiken",
    difficulty: "Hard",
    type: "Vocabulary",
    prompt: "Her achievements are ______ to years of disciplined training.",
    choices: ["attributable", "distractible", "negotiable", "reversible"],
    answer: 0,
    explanation: "be attributable to = 〜に起因する。"
  },
  {
    id: "e7",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The proposal was rejected as ______ and impractical.",
    choices: ["feasible", "vague", "durable", "novel"],
    answer: 1,
    explanation: "曖昧で非現実的だから却下。"
  },
  {
    id: "e8",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The novelist is known for his ______ style and rich imagery.",
    choices: ["eloquent", "random", "hasty", "rigid"],
    answer: 0,
    explanation: "eloquent = 雄弁な/表現豊かな。"
  },
  {
    id: "e9",
    exam: "Eiken",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "The committee decided to ______ the launch until safety tests are complete.",
    choices: ["postpone", "compile", "neglect", "occupy"],
    answer: 0,
    explanation: "完了まで延期するので postpone。"
  },
  {
    id: "e10",
    exam: "Eiken",
    difficulty: "Hard",
    type: "Vocabulary",
    prompt: "The scientist remained ______ despite harsh criticism.",
    choices: ["resolute", "restless", "reckless", "redundant"],
    answer: 0,
    explanation: "resolute = 断固とした。"
  },
  {
    id: "e11",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The lecture provided a ______ explanation of the process.",
    choices: ["comprehensive", "fragile", "arbitrary", "casual"],
    answer: 0,
    explanation: "comprehensive = 包括的。"
  },
  {
    id: "e12",
    exam: "Eiken",
    difficulty: "Hard",
    type: "Vocabulary",
    prompt: "The company’s profits were ______ by rising energy costs.",
    choices: ["eroded", "elevated", "mirrored", "secured"],
    answer: 0,
    explanation: "利益が侵食される = eroded。"
  },
  {
    id: "e13",
    exam: "Eiken",
    difficulty: "Hard",
    type: "Vocabulary",
    prompt: "The author is accused of ______ the historical record.",
    choices: ["distorting", "composing", "tolerating", "observing"],
    answer: 0,
    explanation: "記録を歪める = distort。"
  },
  {
    id: "e14",
    exam: "Eiken",
    difficulty: "Hard",
    type: "Vocabulary",
    prompt: "The new findings ______ the earlier theory.",
    choices: ["undermine", "assemble", "imitate", "restore"],
    answer: 0,
    explanation: "理論を弱める/覆す = undermine。"
  },
  {
    id: "e15",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "Her speech was a ______ appeal for environmental action.",
    choices: ["compelling", "hollow", "obscure", "timid"],
    answer: 0,
    explanation: "compelling = 説得力のある。"
  },
  {
    id: "e16",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "Had I known the results, I ______ a different approach.",
    choices: ["would take", "would have taken", "take", "had taken"],
    answer: 1,
    explanation: "仮定法過去完了は would have + 過去分詞。"
  },
  {
    id: "e17",
    exam: "Eiken",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "No sooner ______ the announcement than the stock price fell.",
    choices: ["made", "was made", "had made", "did make"],
    answer: 1,
    explanation: "No sooner の倒置で受動の形が最適。"
  },
  {
    id: "e18",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "The report is said ______ by a team of experts.",
    choices: ["to have prepared", "to have been prepared", "to prepare", "to be preparing"],
    answer: 1,
    explanation: "過去の受動は to have been prepared。"
  },
  {
    id: "e19",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "Not only ______ the deadline, but it also exceeded expectations.",
    choices: ["it met", "did it meet", "it did meet", "met it"],
    answer: 1,
    explanation: "否定語句の倒置で did it meet。"
  },
  {
    id: "e20",
    exam: "Eiken",
    difficulty: "Easy",
    type: "Grammar",
    prompt: "The proposal, along with several alternatives, ______ under review.",
    choices: ["are", "were", "is", "have been"],
    answer: 2,
    explanation: "主語は proposal なので単数。"
  },
  // TOEIC 20
  {
    id: "t1",
    exam: "TOEIC",
    difficulty: "Easy",
    type: "Grammar",
    prompt: "The finance team will ______ the quarterly report by Friday.",
    choices: ["finalize", "deny", "resign", "locate"],
    answer: 0,
    explanation: "報告書を完成させる = finalize。"
  },
  {
    id: "t2",
    exam: "TOEIC",
    difficulty: "Easy",
    type: "Grammar",
    prompt: "The meeting has been moved ______ next Tuesday.",
    choices: ["in", "to", "at", "on"],
    answer: 1,
    explanation: "moved to が定型。"
  },
  {
    id: "t3",
    exam: "TOEIC",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "Please submit your travel ______ with the attached form.",
    choices: ["receipts", "recipes", "reserves", "retreats"],
    answer: 0,
    explanation: "旅費精算は receipts。"
  },
  {
    id: "t4",
    exam: "TOEIC",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "The new policy will take ______ on April 1.",
    choices: ["form", "effect", "place", "charge"],
    answer: 1,
    explanation: "take effect = 施行される。"
  },
  {
    id: "t5",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "The lobby will be closed ______ renovation work.",
    choices: ["because", "due to", "despite", "whereas"],
    answer: 1,
    explanation: "名詞句なので due to。"
  },
  {
    id: "t6",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "Ms. Tanaka is responsible ______ client relations in Asia.",
    choices: ["of", "for", "with", "to"],
    answer: 1,
    explanation: "responsible for が定型。"
  },
  {
    id: "t7",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The manual provides detailed ______ for installing the software.",
    choices: ["instructions", "inventions", "instruments", "intentions"],
    answer: 0,
    explanation: "設置手順は instructions。"
  },
  {
    id: "t8",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The supplier cannot meet the ______ because of shortages.",
    choices: ["deadline", "dialogue", "discount", "diagram"],
    answer: 0,
    explanation: "shortages で納期に間に合わない。"
  },
  {
    id: "t9",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The CEO thanked staff for their ______ efforts.",
    choices: ["diligent", "vacant", "trivial", "fragile"],
    answer: 0,
    explanation: "勤勉な努力 = diligent efforts。"
  },
  {
    id: "t10",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The conference room is ______ for 3 p.m.",
    choices: ["reserved", "resigned", "resumed", "revised"],
    answer: 0,
    explanation: "部屋は予約される = reserved。"
  },
  {
    id: "t11",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "The report must be ______ before distribution.",
    choices: ["revised", "revived", "relieved", "revealed"],
    answer: 0,
    explanation: "配布前に改訂する。"
  },
  {
    id: "t12",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "Sales have increased ______ 8% this quarter.",
    choices: ["by", "at", "for", "with"],
    answer: 0,
    explanation: "割合は by。"
  },
  {
    id: "t13",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "The product is available ______ a limited time.",
    choices: ["within", "for", "among", "between"],
    answer: 1,
    explanation: "for a limited time。"
  },
  {
    id: "t14",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "Please ______ the form and return it by email.",
    choices: ["complete", "compete", "comply", "compile"],
    answer: 0,
    explanation: "フォームを記入する = complete。"
  },
  {
    id: "t15",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "The staff worked ______ to meet the deadline.",
    choices: ["steadily", "scarcely", "lately", "casually"],
    answer: 0,
    explanation: "着実に = steadily。"
  },
  {
    id: "t16",
    exam: "TOEIC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "The marketing budget was ______ than expected, so the campaign was scaled back.",
    choices: ["lower", "lowest", "low", "lowered"],
    answer: 0,
    explanation: "比較級 lower が適切。"
  },
  {
    id: "t17",
    exam: "TOEIC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "The contract will remain valid unless either party ______ written notice.",
    choices: ["provides", "provided", "will provide", "providing"],
    answer: 0,
    explanation: "unless 節は現在形。"
  },
  {
    id: "t18",
    exam: "TOEIC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "The software update, along with its security patch, ______ next week.",
    choices: ["are released", "were released", "is released", "have released"],
    answer: 2,
    explanation: "主語は update なので単数。"
  },
  {
    id: "t19",
    exam: "TOEIC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "Employees who ______ the seminar will receive certificates.",
    choices: ["attend", "attends", "attending", "attended"],
    answer: 0,
    explanation: "主語が employees なので attend。"
  },
  {
    id: "t20",
    exam: "TOEIC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "The proposal is said ______ by the legal department.",
    choices: ["to review", "to have reviewed", "to have been reviewed", "to be reviewing"],
    answer: 2,
    explanation: "過去の受動は to have been reviewed。"
  },

  // TOEFL 20
  {
    id: "f1",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The author’s main purpose is to ______.",
    choices: ["criticize a theory", "explain a process", "narrate an event", "propose a policy"],
    answer: 1,
    explanation: "全体が過程説明。"
  },
  {
    id: "f2",
    exam: "TOEFL",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "The word “derive” is closest in meaning to ______.",
    choices: ["obtain", "ignore", "prevent", "delay"],
    answer: 0,
    explanation: "derive = obtain。"
  },
  {
    id: "f3",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The passage implies that early scientists ______.",
    choices: ["relied on inaccurate instruments", "rejected all mathematical models", "avoided observations", "worked without collaboration"],
    answer: 0,
    explanation: "初期は観測が限られ精度も低い。"
  },
  {
    id: "f4",
    exam: "TOEFL",
    difficulty: "Easy",
    type: "Listening",
    prompt: "The lecture indicates that erosion is primarily caused by ______.",
    choices: ["water movement", "animal activity", "earthquakes", "solar radiation"],
    answer: 0,
    explanation: "侵食は水の作用が主。"
  },
  {
    id: "f5",
    exam: "TOEFL",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "The word “subtle” is closest in meaning to ______.",
    choices: ["slight", "obvious", "noisy", "rigid"],
    answer: 0,
    explanation: "subtle = slight。"
  },
  {
    id: "f6",
    exam: "TOEFL",
    difficulty: "Hard",
    type: "Listening",
    prompt: "The professor mentions honeybees to ______.",
    choices: ["provide a counterexample", "define a term", "add a historical detail", "compare two artists"],
    answer: 0,
    explanation: "反例として示している。"
  },
  {
    id: "f7",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Listening",
    prompt: "The speaker suggests the results were unexpected because ______.",
    choices: ["the sample was too small", "previous studies predicted the opposite", "funding was insufficient", "data collection was automated"],
    answer: 1,
    explanation: "先行研究と逆の結果。"
  },
  {
    id: "f8",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The author uses glaciers to illustrate ______.",
    choices: ["human influence on weather", "long-term geological change", "rapid climate shifts", "ocean circulation"],
    answer: 1,
    explanation: "氷河は長期的変化の例。"
  },
  {
    id: "f9",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The passage indicates that the species adapted by ______.",
    choices: ["migrating annually", "changing diet", "decreasing size", "altering reproduction cycles"],
    answer: 3,
    explanation: "繁殖サイクルの変更。"
  },
  {
    id: "f10",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Listening",
    prompt: "The lecture implies the painting was restored to ______.",
    choices: ["attract tourists", "match modern tastes", "reveal original colors", "hide prior damage"],
    answer: 2,
    explanation: "元の色を見せるため。"
  },
  {
    id: "f11",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "“Negligible” most nearly means ______.",
    choices: ["unimportant", "dangerous", "complex", "temporary"],
    answer: 0,
    explanation: "negligible = 取るに足らない。"
  },
  {
    id: "f12",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Listening",
    prompt: "The speaker’s main goal is to ______.",
    choices: ["argue for a policy", "explain a process", "entertain", "criticize a theory"],
    answer: 1,
    explanation: "過程説明。"
  },
  {
    id: "f13",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The passage suggests the invention spread because ______.",
    choices: ["it was cheaper than alternatives", "governments mandated it", "it required no training", "it was patented globally"],
    answer: 0,
    explanation: "代替より安価。"
  },
  {
    id: "f14",
    exam: "TOEFL",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "“Constrain” is closest in meaning to ______.",
    choices: ["limit", "measure", "construct", "extend"],
    answer: 0,
    explanation: "constrain = limit。"
  },
  {
    id: "f15",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The professor contrasts two models in order to ______.",
    choices: ["prove they are identical", "show why one is preferred", "discuss unrelated topics", "reject both completely"],
    answer: 1,
    explanation: "対比で優位性を示す。"
  },
  {
    id: "f16",
    exam: "TOEFL",
    difficulty: "Hard",
    type: "Reading",
    prompt: "The passage implies the writer disagrees with ______.",
    choices: ["the timing of reforms", "the project cost", "the necessity of regulations", "the accuracy of data"],
    answer: 2,
    explanation: "規制の必要性に反対。"
  },
  {
    id: "f17",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Listening",
    prompt: "The speaker notes a limitation: the data were ______.",
    choices: ["incomplete", "fabricated", "automated", "irrelevant"],
    answer: 0,
    explanation: "データ不完全。"
  },
  {
    id: "f18",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "“Catalyst” is used to mean ______.",
    choices: ["a cause that speeds change", "a barrier to reaction", "a stable end state", "a measurement tool"],
    answer: 0,
    explanation: "変化を促進する要因。"
  },
  {
    id: "f19",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The author’s attitude toward the proposal is ______.",
    choices: ["cautiously optimistic", "dismissive", "indifferent", "alarmed"],
    answer: 0,
    explanation: "慎重な楽観。"
  },
  {
    id: "f20",
    exam: "TOEFL",
    difficulty: "Hard",
    type: "Reading",
    prompt: "The passage most likely comes from ______.",
    choices: ["a lab manual", "a newspaper editorial", "a personal diary", "a legal contract"],
    answer: 1,
    explanation: "論説文体。"
  },
  // GTEC 20
  {
    id: "g1",
    exam: "GTEC",
    difficulty: "Easy",
    type: "Grammar",
    prompt: "I haven’t seen him ______ last year.",
    choices: ["for", "since", "during", "while"],
    answer: 1,
    explanation: "現在完了と since。"
  },
  {
    id: "g2",
    exam: "GTEC",
    difficulty: "Easy",
    type: "Grammar",
    prompt: "The movie was ______ than I expected.",
    choices: ["interesting", "more interesting", "most interesting", "interest"],
    answer: 1,
    explanation: "比較級。"
  },
  {
    id: "g3",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "Please let me know ______ you can join the event.",
    choices: ["what", "which", "whether", "where"],
    answer: 2,
    explanation: "可否は whether。"
  },
  {
    id: "g4",
    exam: "GTEC",
    difficulty: "Easy",
    type: "Grammar",
    prompt: "She took a break ______ she was tired.",
    choices: ["because", "although", "unless", "while"],
    answer: 0,
    explanation: "理由の because。"
  },
  {
    id: "g5",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "This book is ______ for beginners.",
    choices: ["suitable", "suit", "suitablity", "suitably"],
    answer: 0,
    explanation: "形容詞 suitable。"
  },
  {
    id: "g6",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "I’m looking forward to ______ from you.",
    choices: ["hear", "hearing", "heard", "to hear"],
    answer: 1,
    explanation: "look forward to + 動名詞。"
  },
  {
    id: "g7",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "He is the student ______ won the contest.",
    choices: ["who", "what", "which", "whose"],
    answer: 0,
    explanation: "人＋主格は who。"
  },
  {
    id: "g8",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "They arrived early ______ avoid traffic.",
    choices: ["in order to", "because of", "despite", "due to"],
    answer: 0,
    explanation: "目的の in order to。"
  },
  {
    id: "g9",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "The room was ______ cleaned before guests arrived.",
    choices: ["thorough", "thoroughly", "through", "thoroughness"],
    answer: 1,
    explanation: "副詞 thoroughly。"
  },
  {
    id: "g10",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "I’ll call you as soon as I ______ home.",
    choices: ["get", "will get", "got", "getting"],
    answer: 0,
    explanation: "時・条件節は現在形。"
  },
  {
    id: "g11",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "We should ______ the issue carefully.",
    choices: ["discuss", "discussion", "discussing", "discussed"],
    answer: 0,
    explanation: "動詞 discuss。"
  },
  {
    id: "g12",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "The train is expected to ______ at 7:30.",
    choices: ["arrive", "arrival", "arriving", "arrived"],
    answer: 0,
    explanation: "to + 動詞原形。"
  },
  {
    id: "g13",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "The teacher asked us ______ our homework.",
    choices: ["finish", "to finish", "finishing", "finished"],
    answer: 1,
    explanation: "ask + 人 + to。"
  },
  {
    id: "g14",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "She speaks English ______ than her brother.",
    choices: ["fluent", "fluently", "more fluent", "more fluently"],
    answer: 3,
    explanation: "副詞の比較級 more fluently。"
  },
  {
    id: "g15",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Grammar",
    prompt: "If it ______ tomorrow, we will cancel the picnic.",
    choices: ["rains", "will rain", "rained", "raining"],
    answer: 0,
    explanation: "条件節は現在形。"
  },
  {
    id: "g16",
    exam: "GTEC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "This is the best restaurant ______ I have ever visited.",
    choices: ["where", "when", "that", "who"],
    answer: 2,
    explanation: "最上級＋関係代名詞は that。"
  },
  {
    id: "g17",
    exam: "GTEC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "He was too busy ______ the phone.",
    choices: ["answer", "to answer", "answering", "answered"],
    answer: 1,
    explanation: "too ... to 構文。"
  },
  {
    id: "g18",
    exam: "GTEC",
    difficulty: "Hard",
    type: "Vocabulary",
    prompt: "The information is ______ on the website.",
    choices: ["available", "availability", "availably", "avail"],
    answer: 0,
    explanation: "形容詞 available。"
  },
  {
    id: "g19",
    exam: "GTEC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "I’m not sure ______ to do next.",
    choices: ["what", "which", "that", "who"],
    answer: 0,
    explanation: "what to do の形。"
  },
  {
    id: "g20",
    exam: "GTEC",
    difficulty: "Hard",
    type: "Grammar",
    prompt: "The manager suggested that we ______ earlier.",
    choices: ["leave", "left", "leaving", "leaves"],
    answer: 0,
    explanation: "suggest that + 原形。"
  },

  // IELTS 20
  {
    id: "i1",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "Choose the best title for a passage about urban farming.",
    choices: ["The Decline of Cities", "Growing Food in Limited Spaces", "Animal Agriculture in History", "Tourism and Local Economies"],
    answer: 1,
    explanation: "都市農業は限られた空間で育てる話。"
  },
  {
    id: "i2",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The writer’s view on renewable energy is ______.",
    choices: ["fully negative", "cautiously positive", "indifferent", "sarcastic"],
    answer: 1,
    explanation: "慎重ながら肯定的。"
  },
  {
    id: "i3",
    exam: "IELTS",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "“Allocate” most nearly means ______.",
    choices: ["distribute", "accelerate", "ignore", "postpone"],
    answer: 0,
    explanation: "allocate = distribute。"
  },
  {
    id: "i4",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The passage suggests teenagers learn best when ______.",
    choices: ["they work alone", "lessons are practical", "homework is optional", "classes are large"],
    answer: 1,
    explanation: "実用的な授業が効果的。"
  },
  {
    id: "i5",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "Which sentence best completes the summary?",
    choices: ["The policy increased pollution", "The policy reduced costs but hurt quality", "The policy improved access while maintaining standards", "The policy had no measurable impact"],
    answer: 2,
    explanation: "改善と標準維持の要約が最適。"
  },
  {
    id: "i6",
    exam: "IELTS",
    difficulty: "Easy",
    type: "Reading",
    prompt: "The chart shows that sales rose steadily from 2018 to 2022. Which is correct?",
    choices: ["Sales decreased every year", "Sales peaked only in 2020", "Sales increased each year", "Sales were constant"],
    answer: 2,
    explanation: "rose steadily = 毎年増加。"
  },
  {
    id: "i7",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The author uses dolphins to ______.",
    choices: ["dispute a claim", "illustrate intelligence in animals", "explain ocean currents", "criticize research funding"],
    answer: 1,
    explanation: "動物知能の例示。"
  },
  {
    id: "i8",
    exam: "IELTS",
    difficulty: "Easy",
    type: "Vocabulary",
    prompt: "“A surge in demand” refers to ______.",
    choices: ["a gradual decline", "a sudden increase", "a steady pattern", "a temporary stop"],
    answer: 1,
    explanation: "surge = 急増。"
  },
  {
    id: "i9",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The passage implies remote work can ______.",
    choices: ["reduce commuting stress", "eliminate all meetings", "lower salaries", "replace all offices"],
    answer: 0,
    explanation: "通勤ストレスの軽減。"
  },
  {
    id: "i10",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The main drawback of the plan is ______.",
    choices: ["its cost", "its simplicity", "its popularity", "its flexibility"],
    answer: 0,
    explanation: "欠点はコスト。"
  },
  {
    id: "i11",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "“Limited resources” highlights ______.",
    choices: ["an advantage", "a constraint", "an example", "a conclusion"],
    answer: 1,
    explanation: "limited resources = 制約。"
  },
  {
    id: "i12",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "“Robust” is closest in meaning to ______.",
    choices: ["weak", "strong", "temporary", "narrow"],
    answer: 1,
    explanation: "robust = 強い。"
  },
  {
    id: "i13",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The new regulation will ______.",
    choices: ["increase waste", "standardize safety procedures", "reduce training", "limit inspections"],
    answer: 1,
    explanation: "標準化が目的。"
  },
  {
    id: "i14",
    exam: "IELTS",
    difficulty: "Hard",
    type: "Reading",
    prompt: "The second paragraph mainly ______.",
    choices: ["defines the problem and gives examples", "lists unrelated facts", "describes a personal story", "argues against all solutions"],
    answer: 0,
    explanation: "問題定義＋例示。"
  },
  {
    id: "i15",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The speaker’s purpose is to ______.",
    choices: ["persuade the audience to act", "entertain with anecdotes", "reject the topic", "provide purely historical facts"],
    answer: 0,
    explanation: "行動を促す。"
  },
  {
    id: "i16",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    prompt: "The graph indicates that unemployment ______ after 2020.",
    choices: ["rose sharply", "fell gradually", "stayed the same", "fluctuated randomly"],
    answer: 1,
    explanation: "fell gradually。"
  },
  {
    id: "i17",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Vocabulary",
    prompt: "“Sustainable” implies ______.",
    choices: ["short-lived", "environmentally balanced", "highly risky", "purely theoretical"],
    answer: 1,
    explanation: "環境的に持続可能。"
  },
  {
    id: "i18",
    exam: "IELTS",
    difficulty: "Hard",
    type: "Reading",
    prompt: "The experiment failed because ______.",
    choices: ["the hypothesis was unclear", "the sample was contaminated", "the equipment was upgraded", "the timeline was extended"],
    answer: 1,
    explanation: "汚染が原因。"
  },
  {
    id: "i19",
    exam: "IELTS",
    difficulty: "Hard",
    type: "Reading",
    prompt: "The writer’s attitude toward the proposal is ______.",
    choices: ["enthusiastic", "skeptical", "indifferent", "amused"],
    answer: 1,
    explanation: "懐疑的。"
  },
  {
    id: "i20",
    exam: "IELTS",
    difficulty: "Hard",
    type: "Reading",
    prompt: "The best conclusion would emphasize ______.",
    choices: ["the need for long-term planning", "the benefits of avoiding change", "the impossibility of improvement", "the irrelevance of data"],
    answer: 0,
    explanation: "長期的計画の必要性。"
  },

  // Passage questions
  {
    id: "ep1",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Reading",
    passageId: "eiken-lib",
    prompt: "The author’s main point is that the debate is about ______.",
    choices: ["replacing books with technology", "preserving identity while adapting", "reducing public funding", "closing small libraries"],
    answer: 1,
    explanation: "結論でアイデンティティを保ちながら適応と述べている。"
  },
  {
    id: "ep2",
    exam: "Eiken",
    difficulty: "Easy",
    type: "Reading",
    passageId: "eiken-lib",
    prompt: "Which is NOT mentioned as a modern library service?",
    choices: ["Digital lending", "Coworking spaces", "Workshops", "Home delivery"],
    answer: 3,
    explanation: "宅配は本文にない。"
  },
  {
    id: "ep3",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Vocabulary",
    passageId: "eiken-lib",
    prompt: "The word “diluted” is closest in meaning to ______.",
    choices: ["strengthened", "weakened", "expanded", "clarified"],
    answer: 1,
    explanation: "diluted = 薄まる。"
  },
  {
    id: "ep4",
    exam: "Eiken",
    difficulty: "Medium",
    type: "Reading",
    passageId: "eiken-lib",
    prompt: "The passage suggests that communities value libraries as ______.",
    choices: ["a private study room", "a neutral shared space", "a place for entertainment only", "a storage for old books"],
    answer: 1,
    explanation: "shared, neutral space と明記。"
  },
  {
    id: "ep5",
    exam: "Eiken",
    difficulty: "Hard",
    type: "Reading",
    passageId: "eiken-lib",
    prompt: "The tone of the passage is best described as ______.",
    choices: ["purely critical", "balanced", "sarcastic", "celebratory"],
    answer: 1,
    explanation: "賛否を示した上で中立的。"
  },

  {
    id: "tp1",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Reading",
    passageId: "toeic-visitor",
    prompt: "What is the main purpose of the memo?",
    choices: ["To announce a new visitor policy", "To report a security incident", "To schedule staff training", "To change office hours"],
    answer: 0,
    explanation: "件名と本文から新ポリシー告知。"
  },
  {
    id: "tp2",
    exam: "TOEIC",
    difficulty: "Easy",
    type: "Reading",
    passageId: "toeic-visitor",
    prompt: "When does the new policy begin?",
    choices: ["April 1", "April 15", "May 1", "May 15"],
    answer: 1,
    explanation: "Beginning April 15。"
  },
  {
    id: "tp3",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Reading",
    passageId: "toeic-visitor",
    prompt: "What should employees do when expecting guests?",
    choices: ["Issue badges directly", "Notify the receptionist in advance", "Escort guests from the parking lot", "Email the legal department"],
    answer: 1,
    explanation: "事前に受付へ連絡。"
  },
  {
    id: "tp4",
    exam: "TOEIC",
    difficulty: "Hard",
    type: "Reading",
    passageId: "toeic-visitor",
    prompt: "Why is the policy being introduced?",
    choices: ["To reduce staffing costs", "To improve security and streamline entry", "To restrict all visitors", "To expand the lobby"],
    answer: 1,
    explanation: "security と streamline entry が理由。"
  },
  {
    id: "tp5",
    exam: "TOEIC",
    difficulty: "Medium",
    type: "Reading",
    passageId: "toeic-visitor",
    prompt: "What happens to visitors without a badge?",
    choices: ["They can enter with an employee", "They must wait outside", "They are not allowed past the lobby", "They receive a permanent pass"],
    answer: 2,
    explanation: "ロビーより先へ進めない。"
  },

  {
    id: "fp1",
    exam: "TOEFL",
    difficulty: "Easy",
    type: "Reading",
    passageId: "toefl-polar",
    prompt: "The passage indicates that early expeditions relied on ______.",
    choices: ["extensive datasets", "limited observations", "automated models", "satellite imagery"],
    answer: 1,
    explanation: "limited observations と明記。"
  },
  {
    id: "fp2",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    passageId: "toefl-polar",
    prompt: "The shift in polar science was primarily due to ______.",
    choices: ["new funding policies", "improved measurement technology", "longer expeditions", "political pressure"],
    answer: 1,
    explanation: "計測技術の向上。"
  },
  {
    id: "fp3",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Vocabulary",
    passageId: "toefl-polar",
    prompt: "The word “speculative” most nearly means ______.",
    choices: ["evidence-based", "uncertain", "practical", "repetitive"],
    answer: 1,
    explanation: "speculative = 不確かな。"
  },
  {
    id: "fp4",
    exam: "TOEFL",
    difficulty: "Hard",
    type: "Reading",
    passageId: "toefl-polar",
    prompt: "What did new measurements reveal?",
    choices: ["Ice had disappeared", "Simple linear relations", "Complex feedback loops", "No climate interaction"],
    answer: 2,
    explanation: "complex feedback loops が明示。"
  },
  {
    id: "fp5",
    exam: "TOEFL",
    difficulty: "Medium",
    type: "Reading",
    passageId: "toefl-polar",
    prompt: "The final sentence implies that modern models ______.",
    choices: ["ignore earlier explorers", "require fewer variables", "must include new interactions", "are purely speculative"],
    answer: 2,
    explanation: "相互作用を考慮する必要がある。"
  },

  {
    id: "gp1",
    exam: "GTEC",
    difficulty: "Easy",
    type: "Reading",
    passageId: "gtec-context",
    prompt: "The passage says vocabulary is remembered better when learned ______.",
    choices: ["in context", "alone", "by writing lists", "through translation"],
    answer: 0,
    explanation: "learned in context が答え。"
  },
  {
    id: "gp2",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Reading",
    passageId: "gtec-context",
    prompt: "Which activity is NOT mentioned?",
    choices: ["Reading short articles", "Listening to podcasts", "Watching videos", "Taking grammar tests"],
    answer: 3,
    explanation: "文法テストは未言及。"
  },
  {
    id: "gp3",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Vocabulary",
    passageId: "gtec-context",
    prompt: "What does “exposure” refer to?",
    choices: ["Repeating lists", "Seeing words used", "Translating sentences", "Writing essays"],
    answer: 1,
    explanation: "実際の使用に触れること。"
  },
  {
    id: "gp4",
    exam: "GTEC",
    difficulty: "Hard",
    type: "Reading",
    passageId: "gtec-context",
    prompt: "The passage implies that context learning helps ______.",
    choices: ["reduce confidence", "avoid mistakes completely", "improve recall in real conversations", "replace memorization entirely"],
    answer: 2,
    explanation: "会話での想起を助ける。"
  },
  {
    id: "gp5",
    exam: "GTEC",
    difficulty: "Medium",
    type: "Reading",
    passageId: "gtec-context",
    prompt: "The author’s attitude is best described as ______.",
    choices: ["dismissive of memorization", "balanced and practical", "critical of reading", "indifferent to learning methods"],
    answer: 1,
    explanation: "暗記も認めつつ文脈学習を推奨。"
  },

  {
    id: "ip1",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    passageId: "ielts-remote",
    prompt: "The passage suggests that creativity in remote work is ______.",
    choices: ["always lower", "always higher", "dependent on task type", "unrelated to collaboration"],
    answer: 2,
    explanation: "タスクの種類に依存。"
  },
  {
    id: "ip2",
    exam: "IELTS",
    difficulty: "Easy",
    type: "Vocabulary",
    passageId: "ielts-remote",
    prompt: "“Spontaneous encounters” refers to ______.",
    choices: ["planned meetings", "unplanned interactions", "online training", "formal reviews"],
    answer: 1,
    explanation: "予定外の交流。"
  },
  {
    id: "ip3",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Reading",
    passageId: "ielts-remote",
    prompt: "The author implies that many organizations choose hybrid models because ______.",
    choices: ["they eliminate costs", "no single approach fits all tasks", "employees prefer long commutes", "collaboration is unnecessary"],
    answer: 1,
    explanation: "タスクにより最適が異なるため。"
  },
  {
    id: "ip4",
    exam: "IELTS",
    difficulty: "Medium",
    type: "Vocabulary",
    passageId: "ielts-remote",
    prompt: "The word “contested” is closest in meaning to ______.",
    choices: ["agreed upon", "debated", "solved", "ignored"],
    answer: 1,
    explanation: "contested = debated。"
  },
  {
    id: "ip5",
    exam: "IELTS",
    difficulty: "Hard",
    type: "Reading",
    passageId: "ielts-remote",
    prompt: "The tone of the passage is best described as ______.",
    choices: ["biased", "balanced", "emotional", "sarcastic"],
    answer: 1,
    explanation: "両論提示でバランスが取れている。"
  }
];

const wordBanks = {
  Easy: [
    { word: "about", meaning: "約〜" },
    { word: "agree", meaning: "同意する" },
    { word: "allow", meaning: "許す" },
    { word: "arrive", meaning: "到着する" },
    { word: "aware", meaning: "気づいている" },
    { word: "basic", meaning: "基本的な" },
    { word: "borrow", meaning: "借りる" },
    { word: "bright", meaning: "明るい" },
    { word: "build", meaning: "建てる" },
    { word: "careful", meaning: "注意深い" },
    { word: "change", meaning: "変える" },
    { word: "choose", meaning: "選ぶ" },
    { word: "common", meaning: "一般的な" },
    { word: "confirm", meaning: "確認する" },
    { word: "create", meaning: "作り出す" },
    { word: "daily", meaning: "毎日の" },
    { word: "decide", meaning: "決める" },
    { word: "deliver", meaning: "配達する" },
    { word: "depend", meaning: "依存する" },
    { word: "describe", meaning: "描写する" },
    { word: "develop", meaning: "発展させる" },
    { word: "difference", meaning: "違い" },
    { word: "direct", meaning: "直接の" },
    { word: "discover", meaning: "発見する" },
    { word: "effort", meaning: "努力" },
    { word: "enjoy", meaning: "楽しむ" },
    { word: "equal", meaning: "平等な" },
    { word: "exact", meaning: "正確な" },
    { word: "explain", meaning: "説明する" },
    { word: "factory", meaning: "工場" },
    { word: "famous", meaning: "有名な" },
    { word: "favorite", meaning: "お気に入りの" },
    { word: "feature", meaning: "特徴" },
    { word: "follow", meaning: "従う" },
    { word: "friendly", meaning: "親しみやすい" },
    { word: "future", meaning: "将来" },
    { word: "general", meaning: "一般の" },
    { word: "healthy", meaning: "健康な" },
    { word: "improve", meaning: "改善する" },
    { word: "include", meaning: "含む" },
    { word: "increase", meaning: "増加する" },
    { word: "indicate", meaning: "示す" },
    { word: "inform", meaning: "知らせる" },
    { word: "install", meaning: "設置する" },
    { word: "interest", meaning: "興味" },
    { word: "introduce", meaning: "紹介する" },
    { word: "journey", meaning: "旅" },
    { word: "manage", meaning: "管理する" },
    { word: "mention", meaning: "言及する" },
    { word: "natural", meaning: "自然な" },
    { word: "notice", meaning: "通知" },
    { word: "offer", meaning: "提供する" },
    { word: "opinion", meaning: "意見" },
    { word: "prepare", meaning: "準備する" },
    { word: "reduce", meaning: "減らす" },
    { word: "regular", meaning: "定期的な" },
    { word: "remain", meaning: "残る" },
    { word: "request", meaning: "依頼" },
    { word: "result", meaning: "結果" },
    { word: "similar", meaning: "似ている" },
    { word: "support", meaning: "支援する" },
    { word: "supply", meaning: "供給する" },
    { word: "travel", meaning: "旅行する" },
    { word: "typical", meaning: "典型的な" },
    { word: "useful", meaning: "役に立つ" },
    { word: "value", meaning: "価値" },
    { word: "worry", meaning: "心配する" },
    { word: "achieve", meaning: "達成する" },
    { word: "announce", meaning: "発表する" },
    { word: "assist", meaning: "手伝う" },
    { word: "attend", meaning: "出席する" },
    { word: "avoid", meaning: "避ける" },
    { word: "balance", meaning: "均衡" }
  ],
  Medium: [
    { word: "adequate", meaning: "十分な" },
    { word: "analyze", meaning: "分析する" },
    { word: "approach", meaning: "取り組み" },
    { word: "assume", meaning: "仮定する" },
    { word: "benefit", meaning: "利益" },
    { word: "capacity", meaning: "能力" },
    { word: "category", meaning: "分類" },
    { word: "circumstance", meaning: "状況" },
    { word: "clarify", meaning: "明確にする" },
    { word: "commit", meaning: "約束する" },
    { word: "compare", meaning: "比較する" },
    { word: "conclude", meaning: "結論づける" },
    { word: "conduct", meaning: "実施する" },
    { word: "confirm", meaning: "確認する" },
    { word: "consequence", meaning: "結果" },
    { word: "consider", meaning: "考慮する" },
    { word: "consistent", meaning: "一貫した" },
    { word: "consume", meaning: "消費する" },
    { word: "contribute", meaning: "貢献する" },
    { word: "convince", meaning: "納得させる" },
    { word: "critical", meaning: "重要な" },
    { word: "decline", meaning: "減少する" },
    { word: "demonstrate", meaning: "実証する" },
    { word: "derive", meaning: "得る" },
    { word: "detect", meaning: "検知する" },
    { word: "determine", meaning: "決定する" },
    { word: "distinct", meaning: "明確に異なる" },
    { word: "domestic", meaning: "国内の" },
    { word: "emerge", meaning: "現れる" },
    { word: "emphasis", meaning: "強調" },
    { word: "establish", meaning: "設立する" },
    { word: "estimate", meaning: "見積もる" },
    { word: "evaluate", meaning: "評価する" },
    { word: "evidence", meaning: "証拠" },
    { word: "exclude", meaning: "除外する" },
    { word: "expand", meaning: "拡大する" },
    { word: "factor", meaning: "要因" },
    { word: "feature", meaning: "特徴" },
    { word: "finance", meaning: "資金" },
    { word: "generate", meaning: "生み出す" },
    { word: "impact", meaning: "影響" },
    { word: "implement", meaning: "実行する" },
    { word: "indicate", meaning: "示す" },
    { word: "initial", meaning: "最初の" },
    { word: "interpret", meaning: "解釈する" },
    { word: "maintain", meaning: "維持する" },
    { word: "modify", meaning: "修正する" },
    { word: "outcome", meaning: "結果" },
    { word: "participate", meaning: "参加する" },
    { word: "perceive", meaning: "認識する" },
    { word: "persuade", meaning: "説得する" },
    { word: "predict", meaning: "予測する" },
    { word: "priority", meaning: "優先事項" },
    { word: "process", meaning: "過程" },
    { word: "promote", meaning: "促進する" },
    { word: "proportion", meaning: "割合" },
    { word: "purchase", meaning: "購入する" },
    { word: "require", meaning: "必要とする" },
    { word: "resolve", meaning: "解決する" },
    { word: "resource", meaning: "資源" },
    { word: "restrict", meaning: "制限する" },
    { word: "reveal", meaning: "明らかにする" },
    { word: "significant", meaning: "重要な" },
    { word: "strategy", meaning: "戦略" },
    { word: "sufficient", meaning: "十分な" },
    { word: "transfer", meaning: "移転する" },
    { word: "transform", meaning: "変革する" },
    { word: "update", meaning: "更新する" },
    { word: "valid", meaning: "有効な" },
    { word: "vary", meaning: "変化する" },
    { word: "version", meaning: "版" },
    { word: "widespread", meaning: "広範囲の" },
    { word: "withdraw", meaning: "撤回する" },
    { word: "acquire", meaning: "獲得する" },
    { word: "adjust", meaning: "調整する" },
    { word: "approve", meaning: "承認する" },
    { word: "attribute", meaning: "属性" },
    { word: "cooperate", meaning: "協力する" },
    { word: "delay", meaning: "遅らせる" },
    { word: "expand", meaning: "拡大する" },
    { word: "guarantee", meaning: "保証する" },
    { word: "identify", meaning: "特定する" },
    { word: "limitation", meaning: "制約" }
  ],
  Hard: [
    { word: "abstain", meaning: "控える" },
    { word: "accelerate", meaning: "加速する" },
    { word: "ambiguous", meaning: "曖昧な" },
    { word: "appraise", meaning: "評価する" },
    { word: "arbitrary", meaning: "恣意的な" },
    { word: "assess", meaning: "評価する" },
    { word: "attain", meaning: "達成する" },
    { word: "augment", meaning: "増やす" },
    { word: "coherent", meaning: "首尾一貫した" },
    { word: "coincide", meaning: "一致する" },
    { word: "comply", meaning: "従う" },
    { word: "constrain", meaning: "制約する" },
    { word: "contemplate", meaning: "熟考する" },
    { word: "contradict", meaning: "矛盾する" },
    { word: "controversy", meaning: "論争" },
    { word: "converge", meaning: "収束する" },
    { word: "deduce", meaning: "推論する" },
    { word: "deficient", meaning: "欠乏した" },
    { word: "deteriorate", meaning: "悪化する" },
    { word: "discrete", meaning: "個別の" },
    { word: "disseminate", meaning: "広める" },
    { word: "distort", meaning: "歪める" },
    { word: "elaborate", meaning: "精巧な" },
    { word: "eliminate", meaning: "排除する" },
    { word: "eminent", meaning: "著名な" },
    { word: "empirical", meaning: "実証的な" },
    { word: "encompass", meaning: "包含する" },
    { word: "enhance", meaning: "高める" },
    { word: "equitable", meaning: "公正な" },
    { word: "eradicate", meaning: "根絶する" },
    { word: "exhaustive", meaning: "徹底的な" },
    { word: "facilitate", meaning: "促進する" },
    { word: "feasible", meaning: "実行可能な" },
    { word: "fluctuate", meaning: "変動する" },
    { word: "formulate", meaning: "体系化する" },
    { word: "frugal", meaning: "倹約的な" },
    { word: "hypothesis", meaning: "仮説" },
    { word: "imminent", meaning: "差し迫った" },
    { word: "inherent", meaning: "固有の" },
    { word: "integrate", meaning: "統合する" },
    { word: "intrinsic", meaning: "本質的な" },
    { word: "irreversible", meaning: "不可逆の" },
    { word: "marginal", meaning: "わずかな" },
    { word: "mitigate", meaning: "緩和する" },
    { word: "negligible", meaning: "取るに足らない" },
    { word: "notwithstanding", meaning: "〜にもかかわらず" },
    { word: "obsolete", meaning: "時代遅れの" },
    { word: "paradox", meaning: "逆説" },
    { word: "pervasive", meaning: "広範に浸透した" },
    { word: "plausible", meaning: "もっともらしい" },
    { word: "predominant", meaning: "支配的な" },
    { word: "preliminary", meaning: "予備の" },
    { word: "profound", meaning: "深遠な" },
    { word: "prohibit", meaning: "禁止する" },
    { word: "prospective", meaning: "見込みのある" },
    { word: "rational", meaning: "合理的な" },
    { word: "redundant", meaning: "余分な" },
    { word: "relinquish", meaning: "放棄する" },
    { word: "rigorous", meaning: "厳格な" },
    { word: "simulate", meaning: "模擬する" },
    { word: "subsequent", meaning: "その後の" },
    { word: "substantiate", meaning: "立証する" },
    { word: "suppress", meaning: "抑制する" },
    { word: "sustainable", meaning: "持続可能な" },
    { word: "tangible", meaning: "具体的な" },
    { word: "tentative", meaning: "暫定的な" },
    { word: "terminate", meaning: "終了させる" },
    { word: "undermine", meaning: "弱める" },
    { word: "viable", meaning: "実行可能な" },
    { word: "vulnerable", meaning: "脆弱な" },
    { word: "withstand", meaning: "耐える" }
  ]
};

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickMany(list, count) {
  const result = [];
  let pool = shuffle(list);
  let index = 0;
  for (let i = 0; i < count; i += 1) {
    if (index >= pool.length) {
      pool = shuffle(list);
      index = 0;
    }
    result.push(pool[index]);
    index += 1;
  }
  return result;
}

function makeChoices(correct, meanings) {
  const options = [correct];
  while (options.length < 4) {
    const candidate = meanings[Math.floor(Math.random() * meanings.length)];
    if (!options.includes(candidate)) {
      options.push(candidate);
    }
  }
  return shuffle(options);
}

function generateWordQuestionsForExam(exam, counts) {
  const result = [];
  ["Easy", "Medium", "Hard"].forEach((difficulty) => {
    const items = pickMany(wordBanks[difficulty], counts[difficulty]);
    const meanings = wordBanks[difficulty].map((item) => item.meaning);
    items.forEach((item, index) => {
      const choices = makeChoices(item.meaning, meanings);
      const answer = choices.indexOf(item.meaning);
      result.push({
        id: `${exam}-${difficulty}-w${index + 1}`,
        exam,
        difficulty,
        type: "Word Meaning",
        prompt: `Choose the correct Japanese meaning of the word: ${item.word}`,
        choices,
        answer,
        explanation: `${item.word} = ${item.meaning}`
      });
    });
  });
  return result;
}

const wordQuestions = [
  ...generateWordQuestionsForExam("Eiken", { Easy: 200, Medium: 400, Hard: 400 }),
  ...generateWordQuestionsForExam("TOEIC", { Easy: 200, Medium: 400, Hard: 400 }),
  ...generateWordQuestionsForExam("TOEFL", { Easy: 200, Medium: 400, Hard: 400 }),
  ...generateWordQuestionsForExam("GTEC", { Easy: 200, Medium: 400, Hard: 400 }),
  ...generateWordQuestionsForExam("IELTS", { Easy: 200, Medium: 400, Hard: 400 })
];

const clozeTemplates = {
  Email: {
    Easy: [
      { text: "Subject: Schedule Update\n\nHello {name},\nThe meeting has been {blank} to next Tuesday due to a conflict.\nBest,\nOffice Team", answer: "postponed", distractors: ["printed", "improved", "visited"], explain: "予定変更なので postponed。" },
      { text: "Subject: Payment Confirmation\n\nDear {name},\nWe have {blank} your payment and will ship the items today.\nRegards,\nBilling", answer: "received", distractors: ["refused", "reversed", "repaired"], explain: "支払いを受領 = received。" },
      { text: "Subject: New Policy\n\nHi {name},\nPlease read the attached {blank} for the updated office rules.\nThanks,\nHR", answer: "document", distractors: ["arrival", "device", "festival"], explain: "規則は document。" },
      { text: "Subject: Delivery Notice\n\nHello {name},\nYour package will {blank} by Friday.\nSincerely,\nLogistics", answer: "arrive", distractors: ["arrivee", "arrives", "arrival"], explain: "助動詞 will + 動詞原形。" },
      { text: "Subject: Training Session\n\nDear {name},\nAttendance is {blank} for all new staff.\nBest,\nTraining", answer: "required", distractors: ["regarded", "relaxed", "returned"], explain: "必須 = required。" }
    ],
    Medium: [
      { text: "Subject: Survey Results\n\nHello {name},\nThe report {blank} that customer satisfaction has risen.\nBest,\nResearch", answer: "indicates", distractors: ["imagines", "ignores", "inherits"], explain: "示す = indicates。" },
      { text: "Subject: Budget Review\n\nDear {name},\nWe need to {blank} expenses before approving the proposal.\nRegards,\nFinance", answer: "evaluate", distractors: ["evade", "elaborate", "eliminate"], explain: "評価する = evaluate。" },
      { text: "Subject: Policy Draft\n\nHi {name},\nPlease {blank} any unclear points in the draft.\nThanks,\nLegal", answer: "clarify", distractors: ["classify", "clarity", "classic"], explain: "明確にする = clarify。" },
      { text: "Subject: Project Status\n\nHello {name},\nThe team will {blank} the milestones and report weekly.\nBest,\nPMO", answer: "monitor", distractors: ["mention", "memorize", "modify"], explain: "監視する = monitor。" },
      { text: "Subject: Vendor Change\n\nDear {name},\nWe will {blank} suppliers if costs remain high.\nRegards,\nProcurement", answer: "switch", distractors: ["stretch", "settle", "scratch"], explain: "切り替える = switch。" }
    ],
    Hard: [
      { text: "Subject: Compliance Notice\n\nDear {name},\nAll departments must {blank} with the updated regulations immediately.\nSincerely,\nCompliance", answer: "comply", distractors: ["compile", "compose", "compare"], explain: "規制に従う = comply。" },
      { text: "Subject: Risk Assessment\n\nHello {name},\nThe report {blank} several vulnerabilities in the system.\nBest,\nSecurity", answer: "identified", distractors: ["intended", "invited", "inherited"], explain: "特定した = identified。" },
      { text: "Subject: Strategic Shift\n\nDear {name},\nWe must {blank} our approach to remain competitive.\nRegards,\nStrategy", answer: "reconsider", distractors: ["recreate", "recover", "recovering"], explain: "再検討する = reconsider。" },
      { text: "Subject: Contract Clause\n\nHello {name},\nThis clause {blank} the company from liability.\nBest,\nLegal", answer: "exempts", distractors: ["extends", "exceeds", "expands"], explain: "免除する = exempt。" },
      { text: "Subject: Data Integrity\n\nDear {name},\nWe must {blank} the findings with additional tests.\nRegards,\nLab", answer: "substantiate", distractors: ["substitute", "subtract", "subside"], explain: "立証する = substantiate。" }
    ]
  },
  Dialogue: {
    Easy: [
      { text: "A: When is the meeting?\nB: It has been {blank} to next Tuesday.", answer: "moved", distractors: ["made", "met", "mailed"], explain: "予定変更は moved。" },
      { text: "A: Did you get the package?\nB: Yes, it {blank} this morning.", answer: "arrived", distractors: ["arose", "arose", "arouse"], explain: "到着した = arrived。" },
      { text: "A: Can you help me?\nB: Sure, I will {blank} you after lunch.", answer: "assist", distractors: ["assistive", "assists", "assisting"], explain: "will + 原形 = assist。" },
      { text: "A: Is the store open today?\nB: Yes, it is open as {blank}.", answer: "usual", distractors: ["use", "using", "useful"], explain: "as usual が定型。" },
      { text: "A: Why are you late?\nB: The train was {blank}.", answer: "delayed", distractors: ["declined", "defined", "derived"], explain: "遅延 = delayed。" }
    ],
    Medium: [
      { text: "A: How was the presentation?\nB: It was {blank} and well organized.", answer: "coherent", distractors: ["cohesion", "cooperate", "coarse"], explain: "首尾一貫した = coherent。" },
      { text: "A: Why did sales drop?\nB: The main {blank} was the price increase.", answer: "factor", distractors: ["feature", "fiction", "fixture"], explain: "要因 = factor。" },
      { text: "A: Should we change the plan?\nB: We need more data to {blank} that.", answer: "justify", distractors: ["justice", "justified", "just"], explain: "正当化する = justify。" },
      { text: "A: Did the test go well?\nB: The results {blank} our hypothesis.", answer: "supported", distractors: ["supplied", "suggested", "sustained"], explain: "仮説を支持する = support。" },
      { text: "A: Any update from HR?\nB: They will {blank} the policy next week.", answer: "announce", distractors: ["announceable", "announcing", "announcer"], explain: "発表する = announce。" }
    ],
    Hard: [
      { text: "A: The proposal seems risky.\nB: We can {blank} the risk by adding safeguards.", answer: "mitigate", distractors: ["motivate", "mediate", "moderate"], explain: "緩和する = mitigate。" },
      { text: "A: Why was the theory rejected?\nB: New evidence {blank} it completely.", answer: "undermined", distractors: ["underlined", "understood", "undertook"], explain: "弱める/覆す = undermine。" },
      { text: "A: Is the plan realistic?\nB: It is {blank} only if funding is secured.", answer: "feasible", distractors: ["flexible", "flexion", "feverish"], explain: "実行可能 = feasible。" },
      { text: "A: The results were unexpected.\nB: Yes, the pattern was {blank}.", answer: "anomalous", distractors: ["analogous", "anonymous", "annoying"], explain: "異常な = anomalous。" },
      { text: "A: Why are we revising the policy?\nB: The current rules are {blank}.", answer: "obsolete", distractors: ["obvious", "obstinate", "obliged"], explain: "時代遅れ = obsolete。" }
    ]
  }
};

const namePool = ["Aki", "Ken", "Mina", "Sora", "Ryo", "Hana", "Taro", "Yui", "Ren", "Sara"];

function fillTemplate(template) {
  const name = namePool[Math.floor(Math.random() * namePool.length)];
  return template.text.replace("{name}", name).replace("{blank}", "_____");
}

function generateClozeQuestionsForExam(exam, counts) {
  const result = [];
  const styles = ["Email", "Dialogue"];
  let styleIndex = 0;
  ["Easy", "Medium", "Hard"].forEach((difficulty) => {
    const target = counts[difficulty];
    for (let i = 0; i < target; i += 1) {
      const style = styles[styleIndex % styles.length];
      styleIndex += 1;
      const pool = clozeTemplates[style][difficulty];
      const tpl = pool[i % pool.length];
      const prompt = fillTemplate(tpl);
      const choices = shuffle([tpl.answer, ...tpl.distractors]);
      const answer = choices.indexOf(tpl.answer);
      result.push({
        id: `${exam}-${style}-${difficulty}-c${i + 1}`,
        exam,
        difficulty,
        type: "Cloze",
        prompt,
        choices,
        answer,
        explanation: tpl.explain
      });
    }
  });
  return result;
}

const readingTemplates = {
  Easy: [
    {
      title: "City Park Renovation",
      text: "The city announced a renovation of Central Park. The plan includes new walking paths, more benches, and better lighting. Construction will start in May and finish by September. Officials say the goal is to make the park safer and more comfortable for families.",
      questions: [
        { prompt: "What is the main purpose of the renovation?", choices: ["To improve safety and comfort", "To build a stadium", "To reduce park size", "To close the park"], answer: 0, explain: "安全性と快適性の向上が目的。" },
        { prompt: "When will construction finish?", choices: ["April", "May", "September", "December"], answer: 2, explain: "September と明記。" },
        { prompt: "Which is mentioned in the plan?", choices: ["New benches", "A swimming pool", "A hotel", "A museum"], answer: 0, explain: "benches が記載。" }
      ]
    },
    {
      title: "Library Event",
      text: "The local library will host a reading event this Saturday. Visitors can meet authors, join small discussion groups, and borrow books for free. The event starts at 10 a.m. and ends at 4 p.m.",
      questions: [
        { prompt: "What can visitors do at the event?", choices: ["Meet authors", "Take exams", "Register for classes", "Buy computers"], answer: 0, explain: "authors に会える。" },
        { prompt: "When does the event end?", choices: ["10 a.m.", "Noon", "4 p.m.", "6 p.m."], answer: 2, explain: "4 p.m. 終了。" },
        { prompt: "What is free?", choices: ["Book borrowing", "Parking", "Meals", "Membership"], answer: 0, explain: "borrow books for free。" }
      ]
    },
    {
      title: "School Lunch Program",
      text: "A school introduced a new lunch program to offer healthier meals. Students can choose from salads, sandwiches, and fruit. The program aims to improve nutrition and encourage better eating habits.",
      questions: [
        { prompt: "What is the goal of the program?", choices: ["Improve nutrition", "Reduce class size", "Extend school hours", "Increase homework"], answer: 0, explain: "栄養改善が目的。" },
        { prompt: "Which food is mentioned?", choices: ["Salads", "Pizza", "Pasta", "Steak"], answer: 0, explain: "salads が本文にある。" },
        { prompt: "What can students do?", choices: ["Choose meals", "Cook lunch", "Skip lunch", "Order delivery"], answer: 0, explain: "choose from とある。" }
      ]
    }
  ],
  Medium: [
    {
      title: "Remote Work Policy",
      text: "A tech company adopted a hybrid work policy. Employees may work from home two days per week, but teams must coordinate schedules to ensure collaboration. Managers reported higher productivity for routine tasks but noted that brainstorming sessions were less frequent.",
      questions: [
        { prompt: "What is required for team schedules?", choices: ["Coordination", "Daily travel", "No meetings", "Fixed desks"], answer: 0, explain: "coordinate schedules と明記。" },
        { prompt: "Which task improved?", choices: ["Routine tasks", "Brainstorming", "Hiring", "Training"], answer: 0, explain: "routine tasks の生産性が向上。" },
        { prompt: "What was less frequent?", choices: ["Brainstorming sessions", "Email use", "Project deadlines", "Customer visits"], answer: 0, explain: "brainstorming が減少。" }
      ]
    },
    {
      title: "Recycling Initiative",
      text: "The city expanded its recycling program to include glass and electronic waste. Residents now receive separate bins and can schedule pickup through an online portal. Officials expect a 15 percent reduction in landfill use within a year.",
      questions: [
        { prompt: "What new items are included?", choices: ["Glass and electronic waste", "Food scraps", "Clothing", "Batteries only"], answer: 0, explain: "glass と electronic waste。" },
        { prompt: "How can residents schedule pickup?", choices: ["Online portal", "Phone only", "In person", "By mail"], answer: 0, explain: "online portal とある。" },
        { prompt: "What is expected to decrease?", choices: ["Landfill use", "Energy prices", "Traffic", "Water use"], answer: 0, explain: "landfill use を減らす。" }
      ]
    },
    {
      title: "Museum Renovation",
      text: "A museum renovated its main hall to display modern art alongside historical artifacts. Curators believe the mix will attract younger visitors while preserving the museum’s educational mission.",
      questions: [
        { prompt: "Why display modern art?", choices: ["To attract younger visitors", "To reduce costs", "To close exhibits", "To store artifacts"], answer: 0, explain: "若い来館者を呼ぶため。" },
        { prompt: "What will be preserved?", choices: ["Educational mission", "Gift shop", "Cafeteria", "Parking"], answer: 0, explain: "educational mission。" },
        { prompt: "What is mixed together?", choices: ["Modern art and artifacts", "Books and films", "Sports and music", "Food and drinks"], answer: 0, explain: "modern art と historical artifacts。" }
      ]
    }
  ],
  Hard: [
    {
      title: "Energy Strategy",
      text: "Facing volatile fuel prices, the company invested in on-site solar generation and long-term supply contracts. While upfront costs were substantial, the board argued that predictable pricing would stabilize operating expenses over time.",
      questions: [
        { prompt: "Why did the board support the plan?", choices: ["To stabilize expenses", "To reduce staff", "To exit the market", "To avoid regulations"], answer: 0, explain: "predictable pricing で安定化。" },
        { prompt: "What was a drawback?", choices: ["High upfront costs", "Shortage of staff", "No suppliers", "Low demand"], answer: 0, explain: "upfront costs が大きい。" },
        { prompt: "What does the company invest in?", choices: ["Solar generation", "Oil drilling", "New offices", "Advertising"], answer: 0, explain: "solar generation に投資。" }
      ]
    },
    {
      title: "Clinical Trial",
      text: "Researchers tested a new drug across multiple hospitals. Although early results showed promise, a larger sample revealed side effects in older patients. The team concluded that the dosage must be adjusted before approval.",
      questions: [
        { prompt: "What did the larger sample reveal?", choices: ["Side effects in older patients", "No benefits", "Lower costs", "Faster recovery for all"], answer: 0, explain: "older patients の副作用。" },
        { prompt: "What must be adjusted?", choices: ["Dosage", "Hospital locations", "Patient ages", "Trial length"], answer: 0, explain: "dosage の調整。" },
        { prompt: "What was the initial impression?", choices: ["Early results were promising", "The drug failed immediately", "The trial was canceled", "The method was outdated"], answer: 0, explain: "early results showed promise。" }
      ]
    },
    {
      title: "Supply Chain Reform",
      text: "After repeated delays, the manufacturer diversified suppliers and redesigned its inventory system. The changes reduced dependence on a single region but required significant retraining across departments.",
      questions: [
        { prompt: "Why were changes made?", choices: ["Repeated delays", "Legal disputes", "New competitors", "Market collapse"], answer: 0, explain: "repeated delays が理由。" },
        { prompt: "What was reduced?", choices: ["Dependence on a single region", "Product quality", "Staff size", "Automation"], answer: 0, explain: "dependence を減らす。" },
        { prompt: "What was required as a result?", choices: ["Retraining", "Office closures", "Price cuts", "Advertising"], answer: 0, explain: "retraining が必要。" }
      ]
    }
  ]
};

function makeReadingPassage(exam, difficulty, index) {
  const templates = readingTemplates[difficulty];
  const tpl = templates[index % templates.length];
  return {
    id: `${exam}-read-${difficulty}-${index + 1}`,
    exam,
    title: tpl.title,
    text: tpl.text
  };
}

function generateReadingQuestionsForExam(exam, counts) {
  const resultQuestions = [];
  const resultPassages = [];
  ["Easy", "Medium", "Hard"].forEach((difficulty) => {
    const total = counts[difficulty];
    for (let i = 0; i < total; i += 1) {
      const passage = makeReadingPassage(exam, difficulty, i);
      resultPassages.push(passage);
      const tpl = readingTemplates[difficulty][i % readingTemplates[difficulty].length];
      const q = tpl.questions[i % tpl.questions.length];
      resultQuestions.push({
        id: `${exam}-readq-${difficulty}-${i + 1}`,
        exam,
        difficulty,
        type: "Reading",
        passageId: passage.id,
        prompt: q.prompt,
        choices: q.choices,
        answer: q.answer,
        explanation: q.explain
      });
    }
  });
  return { passages: resultPassages, questions: resultQuestions };
}

const readingSets = [
  generateReadingQuestionsForExam("Eiken", { Easy: 20, Medium: 40, Hard: 40 }),
  generateReadingQuestionsForExam("TOEIC", { Easy: 20, Medium: 40, Hard: 40 }),
  generateReadingQuestionsForExam("TOEFL", { Easy: 20, Medium: 40, Hard: 40 }),
  generateReadingQuestionsForExam("GTEC", { Easy: 20, Medium: 40, Hard: 40 }),
  generateReadingQuestionsForExam("IELTS", { Easy: 20, Medium: 40, Hard: 40 })
];

readingSets.forEach((set) => {
  passages.push(...set.passages);
});

const readingQuestions = readingSets.flatMap((set) => set.questions);

const clozeQuestions = [
  ...generateClozeQuestionsForExam("Eiken", { Easy: 80, Medium: 160, Hard: 160 }),
  ...generateClozeQuestionsForExam("TOEIC", { Easy: 80, Medium: 160, Hard: 160 }),
  ...generateClozeQuestionsForExam("TOEFL", { Easy: 80, Medium: 160, Hard: 160 }),
  ...generateClozeQuestionsForExam("GTEC", { Easy: 80, Medium: 160, Hard: 160 }),
  ...generateClozeQuestionsForExam("IELTS", { Easy: 80, Medium: 160, Hard: 160 })
];

const questions = [...baseQuestions, ...wordQuestions, ...clozeQuestions, ...readingQuestions];

const state = {
  pool: [],
  quiz: [],
  index: 0,
  answers: [],
  startTime: null,
  timerId: null,
  mode: "practice",
  timeLimit: 0
};

const settingsPanel = document.getElementById("settingsPanel");
const quizPanel = document.getElementById("quizPanel");
const resultPanel = document.getElementById("resultPanel");

const countInput = document.getElementById("countInput");
const countValue = document.getElementById("countValue");
const countNumber = document.getElementById("countNumber");
const includePassage = document.getElementById("includePassage");
const wordOnly = document.getElementById("wordOnly");
const passageOnly = document.getElementById("passageOnly");
const startBtn = document.getElementById("startBtn");
const settingsNote = document.getElementById("settingsNote");

const questionCount = document.getElementById("questionCount");
const progressBar = document.getElementById("progressBar");
const questionText = document.getElementById("questionText");
const questionTags = document.getElementById("questionTags");
const choicesEl = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackBody = document.getElementById("feedbackBody");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const timerEl = document.getElementById("timer");

const passageBox = document.getElementById("passageBox");
const passageBody = document.getElementById("passageBody");
const passageBodyJP = document.getElementById("passageBodyJP");
const toggleTranslation = document.getElementById("toggleTranslation");

const scoreBox = document.getElementById("scoreBox");
const reviewBtn = document.getElementById("reviewBtn");
const reviewList = document.getElementById("reviewList");
const restartBtn = document.getElementById("restartBtn");
const homeFromQuiz = document.getElementById("homeFromQuiz");
const homeFromResult = document.getElementById("homeFromResult");

const resetAll = document.getElementById("resetAll");
const showAbout = document.getElementById("showAbout");
const aboutModal = document.getElementById("aboutModal");
const closeAbout = document.getElementById("closeAbout");

countInput.addEventListener("input", () => {
  countValue.textContent = countInput.value;
  countNumber.value = countInput.value;
});

countNumber.addEventListener("input", () => {
  const value = Math.max(5, Math.min(200, Math.round(countNumber.value / 5) * 5));
  countNumber.value = value;
  countInput.value = value;
  countValue.textContent = value;
});

function getSelectedValues(containerId) {
  return Array.from(document.querySelectorAll(`#${containerId} input:checked`)).map((el) => el.value);
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildPool() {
  const exams = getSelectedValues("examChips");
  const difficulties = getSelectedValues("difficultyChips");
  const includePassages = includePassage.checked;

  let pool = questions.filter((q) => exams.includes(q.exam) && difficulties.includes(q.difficulty));
  if (wordOnly.checked) {
    pool = pool.filter((q) => q.type === "Word Meaning");
  }
  if (!includePassages && !passageOnly.checked) {
    pool = pool.filter((q) => !q.passageId);
  }
  return pool;
}

function startQuiz() {
  const pool = buildPool();
  if (pool.length === 0) {
    settingsNote.textContent = "条件に合う問題がありません。";
    return;
  }
  settingsNote.textContent = "";

  const count = parseInt(countInput.value, 10);
  const mode = document.querySelector("input[name=mode]:checked").value;
  const timeLimit = parseInt(document.getElementById("timerSelect").value, 10);

  const shuffled = shuffle(pool);
  state.quiz = shuffled.slice(0, Math.min(count, shuffled.length));
  state.pool = pool;
  state.index = 0;
  state.answers = new Array(state.quiz.length).fill(null);
  state.mode = mode;
  state.timeLimit = timeLimit;
  state.startTime = new Date();

  settingsPanel.hidden = true;
  resultPanel.hidden = true;
  quizPanel.hidden = false;

  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  if (timeLimit > 0) {
    const totalSeconds = timeLimit * 60;
    const endTime = Date.now() + totalSeconds * 1000;
    state.timerId = setInterval(() => {
      const remaining = Math.max(0, endTime - Date.now());
      const minutes = Math.floor(remaining / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      timerEl.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      if (remaining === 0) {
        clearInterval(state.timerId);
        state.timerId = null;
        finishQuiz();
      }
    }, 500);
  } else {
    timerEl.textContent = "--:--";
  }

  renderQuestion();
}

function renderQuestion() {
  const q = state.quiz[state.index];
  if (!q) return;

  const progress = ((state.index + 1) / state.quiz.length) * 100;
  progressBar.style.width = `${progress}%`;
  questionCount.textContent = `${state.index + 1} / ${state.quiz.length}`;

  questionText.textContent = q.prompt;
  questionTags.innerHTML = "";
  [q.exam, q.type, q.difficulty].forEach((tag) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    questionTags.appendChild(span);
  });

  const selected = state.answers[state.index];
  choicesEl.innerHTML = "";
  q.choices.forEach((choice, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = `${String.fromCharCode(65 + idx)}. ${choice}`;
    if (selected && selected.choiceIndex === idx) {
      btn.classList.add("selected");
    }
    btn.addEventListener("click", () => selectChoice(idx));
    choicesEl.appendChild(btn);
  });

  const passage = q.passageId ? passages.find((p) => p.id === q.passageId) : null;
  if (passage) {
    passageBox.hidden = false;
    passageBody.textContent = passage.text;
    passageBodyJP.textContent = passage.jp;
    passageBodyJP.hidden = true;
    toggleTranslation.textContent = "日本語訳を表示";
  } else {
    passageBox.hidden = true;
  }

  const showFeedback = state.mode === "practice" && selected;
  if (showFeedback) {
    showFeedbackBox(q, selected.choiceIndex);
  } else {
    feedback.hidden = true;
  }

  prevBtn.disabled = state.index === 0;
  nextBtn.textContent = state.index === state.quiz.length - 1 ? "結果を見る" : "次へ";
}

function selectChoice(choiceIndex) {
  state.answers[state.index] = {
    choiceIndex,
    isCorrect: choiceIndex === state.quiz[state.index].answer
  };
  const choiceButtons = Array.from(choicesEl.children);
  choiceButtons.forEach((btn, idx) => {
    btn.classList.remove("selected", "correct", "incorrect");
    if (idx === choiceIndex) {
      btn.classList.add("selected");
    }
  });

  if (state.mode === "practice") {
    showFeedbackBox(state.quiz[state.index], choiceIndex);
  }
}

function showFeedbackBox(question, choiceIndex) {
  const isCorrect = choiceIndex === question.answer;
  feedback.hidden = false;
  feedbackTitle.textContent = isCorrect ? "正解" : "不正解";
  feedbackBody.textContent = `正解: ${String.fromCharCode(65 + question.answer)}. ${question.choices[question.answer]} / 解説: ${question.explanation}`;

  const buttons = Array.from(choicesEl.children);
  buttons.forEach((btn, idx) => {
    btn.classList.remove("correct", "incorrect");
    if (idx === question.answer) {
      btn.classList.add("correct");
    } else if (idx === choiceIndex) {
      btn.classList.add("incorrect");
    }
  });
}

function finishQuiz() {
  quizPanel.hidden = true;
  resultPanel.hidden = false;

  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }

  const correctCount = state.answers.filter((a) => a && a.isCorrect).length;
  scoreBox.textContent = `${correctCount} / ${state.quiz.length} 正解`;
  reviewList.hidden = true;
}

function showReview() {
  reviewList.innerHTML = "";
  state.quiz.forEach((q, idx) => {
    const answer = state.answers[idx];
    const item = document.createElement("div");
    item.className = "review-item";
    const userChoice = answer ? `${String.fromCharCode(65 + answer.choiceIndex)}. ${q.choices[answer.choiceIndex]}` : "未回答";
    const correct = `${String.fromCharCode(65 + q.answer)}. ${q.choices[q.answer]}`;
    item.innerHTML = `
      <div><strong>Q${idx + 1}</strong> [${q.exam} / ${q.difficulty}]</div>
      <div>${q.prompt}</div>
      <div>あなたの回答: ${userChoice}</div>
      <div>正解: ${correct}</div>
      <div>解説: ${q.explanation}</div>
    `;
    reviewList.appendChild(item);
  });
  reviewList.hidden = false;
}

function resetAllSettings() {
  document.querySelectorAll("#examChips input").forEach((el) => (el.checked = true));
  document.querySelectorAll("#difficultyChips input").forEach((el) => (el.checked = true));
  includePassage.checked = true;
  wordOnly.checked = false;
  passageOnly.checked = false;
  countInput.value = 20;
  countNumber.value = 20;
  countValue.textContent = "20";
  document.querySelector("input[name=mode][value=practice]").checked = true;
  document.getElementById("timerSelect").value = "0";
  settingsNote.textContent = "";
}

function goHome() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  quizPanel.hidden = true;
  resultPanel.hidden = true;
  settingsPanel.hidden = false;
  aboutModal.hidden = true;
}

startBtn.addEventListener("click", startQuiz);("click", startQuiz);
nextBtn.addEventListener("click", () => {
  if (state.index === state.quiz.length - 1) {
    finishQuiz();
  } else {
    state.index += 1;
    renderQuestion();
  }
});
prevBtn.addEventListener("click", () => {
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
  }
});

reviewBtn.addEventListener("click", showReview);
restartBtn.addEventListener("click", () => {
  resultPanel.hidden = true;
  settingsPanel.hidden = false;
});

homeFromQuiz.addEventListener("click", goHome);
homeFromResult.addEventListener("click", goHome);

resetAll.addEventListener("click", resetAllSettings);
showAbout.addEventListener("click", () => (aboutModal.hidden = false));
closeAbout.addEventListener("click", () => (aboutModal.hidden = true));
aboutModal.addEventListener("click", (event) => {
  if (event.target === aboutModal) {
    aboutModal.hidden = true;
  }
});

toggleTranslation.addEventListener("click", () => {
  const isHidden = passageBodyJP.hidden;
  passageBodyJP.hidden = !isHidden;
  toggleTranslation.textContent = isHidden ? "日本語訳を非表示" : "日本語訳を表示";
});



















