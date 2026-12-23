function createForm() {
  const f = FormApp.create('Virtual Village クローズドベータテスト 参加申し込み');
  f.setDescription([
    'FiveM で遊ぶ GTA5 のロールプレイサーバー「Virtual Village」の、クローズドベータテストの申し込みです。',
    '遊び方: https://town-guide.vvil.jp/',
    '',
    '【申し込む前に読んでください】',
    '・開発中のサーバーです。不具合が起きたり、予告なく止まったりすることがあります。',
    '・遊び方、値段、ルールは、テストの途中で変わることがあります。',
    '・お金や持ち物などのデータは、調整や不具合のために、変更したり消したりすることがあります。',
    '・人数に限りがあるため、参加をお断りすることや、お待ちいただくことがあります。',
    '・サーバーの接続先や招待リンクは、ほかの人に教えないでください。',
    '',
    '返事は Discord でお送りします。書いていただいた内容は、参加の判断と連絡にだけ使います。',
  ].join('\n'))
    .setCollectEmail(false)
    .setProgressBar(true)
    .setConfirmationMessage('申し込みありがとうございます。Discord でお返事します。人数の都合で、お時間をいただくことや、お断りすることがあります。');

  // 1ページ目: 基本
  f.addTextItem().setTitle('呼び名').setRequired(true);
  f.addTextItem().setTitle('Discord のユーザー名').setHelpText('例: taro_123（表示名ではなくユーザー名）').setRequired(true);
  f.addMultipleChoiceItem().setTitle('FiveM の経験').setChoiceValues(['はじめて', '少しある', 'よく遊ぶ']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('マイク').setChoiceValues(['使える', '聞くだけ']).setRequired(true);
  f.addCheckboxItem().setTitle('遊べる時間').setChoiceValues(['平日の昼', '平日の夜', '土日の昼', '土日の夜', '深夜']);
  f.addTextItem().setTitle('だれの紹介ですか').setHelpText('いなければ空欄で大丈夫です');
  f.addMultipleChoiceItem().setTitle('MOD を作ってみたいですか')
    .setHelpText('このサーバーには、作った MOD を Web ページから投稿して入れられる仕組みがあります。AI を使って作るのも歓迎です。')
    .setChoiceValues(['作りたい（作ったことがある）', '作ってみたい（はじめて）', '作らないけれど、アイデアは出したい', '遊ぶだけでいい']).setRequired(true);
  f.addParagraphTextItem().setTitle('作ったことのあるもの・作ってみたいもの').setHelpText('MOD のほか、プログラム、3Dモデル、画像、音なども。なければ空欄で大丈夫です');
  const streamer = f.addMultipleChoiceItem().setTitle('配信活動をしていますか').setRequired(true);

  // 2ページ目: 配信する人だけ
  const streamPage = f.addPageBreakItem().setTitle('配信について');
  f.addCheckboxItem().setTitle('配信している媒体').setChoiceValues(['YouTube', 'Twitch', 'ツイキャス', 'ニコニコ生放送', 'Kick', 'TikTok'])
    .showOtherOption(true).setRequired(true);
  f.addParagraphTextItem().setTitle('チャンネルの URL').setHelpText('いくつかあるときは、1行に1つずつ書いてください').setRequired(true);
  f.addTextItem().setTitle('配信での名前').setHelpText('呼び名と同じなら空欄で大丈夫です');
  f.addMultipleChoiceItem().setTitle('このサーバーでの様子を配信したいですか')
    .setChoiceValues(['したい', 'しない', 'まだ決めていない']).setRequired(true);

  // 3ページ目: 全員
  const lastPage = f.addPageBreakItem().setTitle('最後に');
  const agree = [
    '18歳以上です',
    'パソコン版の GTA5 を持っています',
    '遊び方のページを読みました',
    '開発中のベータテストで、不具合や停止、データが消えることがあると分かりました',
    'ほかの人の配信に、自分の声やキャラクターが入ることがあると分かりました',
    '接続先や招待リンクを、ほかの人に教えません',
  ];
  f.addCheckboxItem().setTitle('確認').setHelpText('すべてにチェックを入れてください').setChoiceValues(agree)
    .setValidation(FormApp.createCheckboxValidation().requireSelectExactly(agree.length).build()).setRequired(true);
  f.addParagraphTextItem().setTitle('ひとこと');

  streamer.setChoices([
    streamer.createChoice('はい', streamPage),
    streamer.createChoice('いいえ', lastPage),
  ]);

  Logger.log('申し込み用: ' + f.getPublishedUrl());
  Logger.log('編集用（人に渡さない）: ' + f.getEditUrl());
}
