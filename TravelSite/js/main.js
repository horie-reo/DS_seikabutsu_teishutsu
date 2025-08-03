//$(要素).attr(属性名)        → 属性の値を取得
//$(要素).attr(属性名, 値)    → 属性に値をセット

$(function(){

    //webフォント読み込みのブレをなくす為の記述(ロード時に文字が返還前の状態で表示されることを防ぐ)
    //読み込むときに自動でwf-activeが付与されるが、今回はmain.jsで手動でクラスに追加している
	$('html').addClass('wf-active');

    const window_width = $(window).width();                  //今の画面の横幅を取得し、変数に入れる。
    const place_max = $('.nav a').length;                    //詳細ページの総数=HTML内のnavの中のaタグすべての数（詳細ページの総数）をカウントし、変数に入れる
    const place_id = location.search.replace('?id=', '');    //URLのページid:location.searchで?id=1のような、今いるサイトのパラメーターを取得しreplaceで?id=の部分を空白に変えることで、idの値のみを取得する
    const change_time = 1500;                                //PCTOPページの画像が明るくなる秒数

    let thumbnail_postion = 0;                               //スマホTOPのスライド位置（横にずらっと並んだスマホスライダの位置を定義）
	let thumbnail_count = 1;                                 //スマホTOPのスライド番目(何枚目にいるのか？)

    // console.log(window_width);

    //関数部分
    //スマホTOPページのスライド関数
	function mySlide(type) {

		if(type === 'prev'){
			thumbnail_postion -= window_width;              //サムネのポジションを定義
			thumbnail_count--;                              //prevが押されたらカウントを-

			if(thumbnail_count === 1){
				$('[data-slide="prev"]').fadeOut();         //prevがあったらフェードイン
			}
		}

		if(type === 'next'){
			thumbnail_postion += window_width;              //移動分変数にたす
			thumbnail_count++;                              //サムネをカウント

			if(thumbnail_count <= place_max){               //prevを入れるか入れないか？
				$('[data-slide="prev"]').fadeIn();
			}else{
				thumbnail_postion = 0;                      //最大数は8ですよ
				thumbnail_count = 1;
				$('[data-slide="prev"]').fadeOut();
			}
		}

		$('.main').animate({                                //Jクエリのメソッド、左ずれ
			scrollLeft:thumbnail_postion
		});

		$('.nav a').removeClass('is-active');                       //is-activeを外してから
		$('.nav a').eq(thumbnail_count-1).addClass('is-active');    //is-activeをつける
	}

    //関数部分はここまで


    //実行部分はここから

    //スマホ時のみ適応（スライド関数を使う）
	if(window_width <= 768){
		$('[data-slide]').on('click',function(){            //index.htmlのslideがクリックされたら
			let slide_type = $(this).attr('data-slide');    //data-slideの値を変数に代入
		  mySlide(slide_type);                              //data-slideの値を引数に関数を回す
		});
	}
    
    //PCのみ適用
    else{
		if($('body').attr('id') === 'page-index'){                          //PCの場合、サムネイルをランダム表示する
			setInterval(function(){                                         //(引数２)秒ごとに引数１をするのが,SETinterval
				const random = Math.floor( Math.random() * place_max );     //変数に1-8の値をランダムにとる
				$('.thumbnail li').removeClass('is-active');                //is-activeが除かれたり
				$('.thumbnail li').eq(random).addClass('is-active');        //is-activeが加えられたりする
			},change_time);
		}
	}


    //詳細ページのみ適応
    //placeにおける情報を取ってくるための部分


	if($('body').attr('id') === 'page-place'){                              //placeページ（詳細ページ）の時のみ適用
		$('.place-img img').attr('src', 'img/place/' + place_id +'.jpg');   //.place-img imgをhtmlからとってきて、htmlのsrc属性の部分にimg/place/1.jpegのように値を代入
		$('[data-place]').each(function(index, el) {                        //indexとelはぶっちゃけ使わないが、引数を借りに入れてる。なくても実行できた
			let place_key = $(this).attr('data-place');                     //keyはhtmlからとってきたdata-placeの値
			
			if($(this)[0].tagName == 'A'){                                  //もしthis(data-placeの値がaタグ)なら→サイト遷移する系のもの
				$(this).attr('href', place[place_id - 1][place_key]);       //hrefに値をセット→配列番号は0-1で、そのうちのkeyと一致したものをセット
			}else{
				$(this).text(place[place_id - 1][place_key]);               //aタグ以外ならテキストを出力(もちろんキー及び国番号（配列の順番が一致したもの）)
			}				
		});
		setTimeout(function(){                                              //ローダー処理
			$('.loader-wrap').remove();
		},1000)
	}
});