const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  value = req.query.radio;
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  value = hand;
  if ( hand==パー ) {
    if ( cpu === 'グー' ) judgement = '勝ち';
    else if(cpu === 'チョキ') judgement = '負け';
    else judgement = 'あいこ';
  }
    if ( hand==チョキ ) {
    if ( cpu === 'パー' ) judgement = '勝ち';
    else if(cpu === 'グー') judgement = '負け';
    else judgement = 'あいこ';
  }
  if ( hand==グー ) {
    if ( cpu === 'チョキ' ) judgement = '勝ち';
    else if(cpu === 'パー') judgement = '負け';
    else judgement = 'あいこ';
  }

  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  judgement = 'あいこ';
  total += 1;
  judgement = '負け';
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db2', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.render('db2', { data: station });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});


app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {data: detail} );
});

app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

let guns = [
  { id:1, name:"M4A1", m_number:"M4A1", "mfr.":"コルト", type:"アサルトライフル"},
  { id:2, name:"MP5", m_number:"MP5A5", "mfr.":"ヘッケラー&コッホ", type:"サブマシンガン" },
  { id:3, name:"M24", m_number:"M24 SWS", "mfr.":"レミントン", type:"スナイパーライフル" },
];

app.get("/gun", (req,res) => {
  res.render("gun", {data:guns});
} 
);

app.get("/gun/create/", (req,res) => {
  res.redirect("/public/gun_new.html");
}
);

app.post("/gun", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = guns.length + 1;
  const name = req.body.name;
  const m_number = req.body.m_number;
  const mfr = req.body["mfr."];
  const type = req.body.type;
  guns.push( { id: id, name: name, m_number: m_number, "mfr.": mfr, type: type } );
  console.log( guns );
  res.redirect('/gun');
});

app.get("/gun/:number", (req,res) => {
const number = req.params.number;
const detail = guns[ number ];
res.render("gun_detail",{id: number, data: detail})
})

app.get("/gun/edit/:number",(req,res) => {
  const number = req.params.number;
  const detail = guns[ number ];
  res.render("gun_edit", {id:number, data:detail});
})

app.post("/gun/update/:number", (req,res) => {
  guns[req.params.number].name = req.body.name;
  guns[req.params.number].m_number = req.body.m_number;
  guns[req.params.number]["mfr."] = req.body["mfr."];
  guns[req.params.number].type = req.body.type;
  console.log( guns );
  res.redirect("/gun");
});

app.get("/gun/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  guns.splice( req.params.number, 1 );
  res.redirect('/gun' );
});

let games = [
  { id:1, name:"スーパーマリオブラザーズ", maker:"任天堂", type:"アクション", "units.":40240000 },
  { id:2, name:"ドラゴンクエスト", maker:"エニックス", type:"RPG", "units.":1500000 },
  { id:3, name:"テトリス", maker:"アレクセイ・パジトノフ", type:"パズル", "units.":520000 },
];

app.get("/game", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('game', {data: games} );
});

app.get("/game/create", (req, res) => {
  res.redirect('/public/game_new.html');
});

app.post("/game", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = games.length + 1;
  const name = req.body.name;
  const change = req.body.maker;
  const passengers = req.body.type;
  const units = req.body["units."];
  games.push( { id: id, name: name, maker: maker, type: type, "units.": units } );
  console.log( games );
  res.redirect('/game');
});

app.get("/game/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  games.splice( req.params.number, 1 );
  res.redirect('/game');
});

app.get("/game/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = games[ number ];
  res.render('game_edit', { id: number, data: detail });
});

app.post("/game/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  games[req.params.number].name = req.body.name;
  games[req.params.number].maker = req.body.maker;
  games[req.params.number].type = req.body.type;
  games[req.params.number]["units."] = req.body["units."];
  console.log( games );
  res.redirect('/game');
});

app.get("/game/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = games[ number ];
  res.render('game_detail', { id: number, data: detail });
});

let musics = [
  { id:1, name:"ロウワー", time:"3:50", composer:"ぬゆり", type:"ボカロ" },
  { id:2, name:"VEIL", time:"3:33", composer:"GUCCHO，Dubscribe", type:"EDM" },
  { id:3, name:"ないものねだり", time:"4:00", composer:"谷口鮪", type:"J-POP" },
];

app.get("/music", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('music', { data: musics });
});

app.get("/music/create", (req, res) => {
  res.redirect('/public/music_new.html');
});

app.post("/music", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = musics.length + 1;
  const name = req.body.name;
  const time = req.body.time;
  const composer = req.body.composer;
  const type = req.body.type;
  musics.push( { id: id, name: name, time: time, composer: composer, type: type } );
  console.log( musics );
  res.redirect('/music');
});

app.get("/music/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  musics.splice( req.params.number, 1 );
  res.redirect('/music');
});

app.get("/music/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = musics[ number ];
  res.render('music_edit', { id: number, data: detail });
});

app.post("/music/update/:number", (req,res) => {
  musics[req.params.number].name = req.body.name;
  musics[req.params.number].time = req.body.time;
  musics[req.params.number].composer = req.body.composer;
  musics[req.params.number].type = req.body.type;
  console.log( musics );
  res.redirect("/music");
});

app.get("/music/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = musics[ number ];
  res.render('music_detail', { id: number, data: detail });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
