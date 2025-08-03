$(function(){//ドキュメントレディー、HTMLが読み込まれたら実行する

	const page_type = $('.contents').attr('id');						//htmlからコンテンツというクラスがついているやつの中のidを持ってきて、それを格納する。つまり、これはどのページを開いているかを示す変数
	const param_key = location.search.substring(1).split('=')[0];		//(例)category
	const param_value = location.search.substring(1).split('=')[1];		//(例)men　　　location.searchで指定した変数に?category=menなど、URLのパラメータ部分が全て入る。substring(1)で一文字目今回で言うと?を消し、.split('=')でイコールを境に配列としてに分かれる。そのうえで[1]で配列の1つめ、つまりどのカテゴリーが変数に入る。
	const categorys = ['men', 'woman', 'kids'];							//あとでカテゴリを回すための変数

	let more_count = {
		'brand':3,			//最初だけ見せたいブランドの数
		'items':10			//全てのブランドの数
	}

	//もっと見る関数
	function moreControl(el, num) {						//もっと見るボタンを押したらアイテムが表示されるel=ボタン自身（this）で表現する、num＝何個分増やしたか
		const more_type = $(el).attr('data-more-btn');	//				brandが押されたのか？itemsが押されたのか？.attrでHTMLから''をとってくる（今回はそれを変数の中に入れる、今回はbrandなど）
		const target_list = $(`[data-more-list="${more_type}"]`);		//brandかitemsのulを取得。HTMLのdata-more-list=し、target-listに入れる"${more_type}"というデータ型（今回で言うと${more_type}にbrandなどが入る）をtarget_listに代入
		const max_count = target_list.find('li').length;				//つまりはbrand全部の数.find('li')で＜li＞の要素を取得.lengthでliの数を数える
		more_count[more_type] += num;									//足せるマックスの数、ここまで言ったらボタンを消したい。上で定義したmore_countという配列のうち、1行目で取得したもの（例えばbrand）numは追加したい要素の数、今回で言うと、brandの次が3なので、3がもともと表示されていた数（el）に加えて代入される
		target_list.find(`li:lt(${more_count[more_type]})`).fadeIn();	//{more_count[more_type]}は上の配列のうち、brandなど、持ってきた者だから、3それにnumを足すから、押したらnum文だけ増える処理
																		// そのうえで、find('li') → target_listの中にあるすべての<li>を取得するもの、
																		//それに加え、:lt(n) → 「n番目未満（つまり0〜n-1番目）」の要素を指定するjQueryのセレクタなので
																		//最初から三番目までのli要素ということになる。これを.fadeImつまり表示させる
		if( more_count[more_type] >= max_count ){						// more_count[more_type]は表示しているから押されたら、もっと見るボタンを非表示にする
			$(el).hide();
		}
	}

	

	
	//オブジェクトをhtmlに変換する
	//返り値：html
	function createDom(items,  delate_btn_flg = null){					//2つめの引数はゴミ箱ボタンを入れるため
		let html_template = '';
		let delate_dom = '';
		if(delate_btn_flg){												//delate_btn_flgがtlueなら
			delate_dom = '<div class="cart-delate"><img src="./img/icon_delete.svg"></div>';
		}
		items.forEach(function(item, index){						//itemsはitem_data.jsに入っているitemは一次的に名前をつけただけの配列でそれを回しまくってhtmlテンプレートに入れていく、forearchは引数を2こなんでもいいから必要
			html_template += `<li class="item" data-item-id="${item['id']}">
			    <a href="detail.html?id=${item['id']}">
			      <div class="item-cap"><img src="./img/item/${item['id']}.png" loading="lazy"></div>
			      <div class="item-info">
			        <h3 class="item-name">${item['name']}</h3>
			        <p class="item-text">${item['text']}</p>
			        <div class="item-price">¥${item['price']}</div>
			      </div>
				  ${delate_dom}
			    </a> 
			  </li>`;
			  //この2こ上に${delate_dom}がいた時は使えなかった。
		});
		return html_template;										//これによってまわされたもののドムが形成されていく
	}

	//ランダムなitemをピックアップする
	//返り値ピックアップしたitemが6個入った配列
	function pickUpShuffle(item_data) {								//6つをランダムでかえす関数
		let items = [];
		let rand_check = [];
		for( let i = 0; i < 6; i++ ){								//6回
			let j = Math.floor(Math.random() * item_data.length);	//(Math.randomは0-1の間でランダムな少数を返す)*配列数をMath.floorで小数点以下切り捨て
			if( rand_check.indexOf(j) !== -1 ){						//重複したら
				i--;												//iを1減らす（もう一回回すよ）
				continue;											//もう一回回してねー
			}else{
				rand_check.push(j);									//jをrand_checkに入れます
				items.push(item_data[j]);							//item_data.jsにおけるitem_dataのうちのj番目を格納する		
			}
		}
		return items;
	}

	function searchWordShow() {												
		let result_text;
		if( param_key == 'price' ){
			result_text = `〜${param_value}円`;
			$(`.price-select option[value="${param_value}"]`).prop('selected', true);
		}else{
			result_text = param_value;
		}
		$('.result-text').text(decodeURI(result_text));
	}
//【.prop('selected', true) の意味】

// ■ 機能：
// 　指定した <option> を選択状態にする（セレクトボックス内）

// ■ 書き方：
// 　$('.セレクトボックスのクラス名 option[value="値"]')
// 　　→ .prop('selected', true) をつける

// ■ 例：
// 　$('.price-select option[value="1000"]').prop('selected', true);
// 　　→ <select class="price-select"> の中で、
// 　　　　value="1000" の <option> を選択済みにする

// ■ .prop() は「要素の状態（プロパティ）」を変更するjQueryメソッド



	//idの値と一致したitem_dataを返す関数
	//引数はなしで、param_valueのidと一致したitemが返ってくる
	function getItemSingle() {
		return item_data.find(function(item){			//it4em_data.jsのitem_dataから、
			return item['id'] == param_value;			//id==param_balueを探して、孫一つの配列を返す
		});
	}



	//配列をフィルタリングして配列を返す
	//返り値：item_data.jsのitemsから抽出した配列(items配列を返している)
	function getItemList(key, value = null){						//何が欲しいのかがkey:new,category,など
		const search_value = value ? value : param_value;			//valueがあれば、valueをいれてね、無ければparam_valueをいれてね。インデックスページにはパラメータがないからvalueつまりnullが入る
																	//
		const freewords = ['name','text'];							//item_data.jsを見る
		const items = item_data.filter(function(item, index) {		//itemsにフィルターを書けたものを入れる、引数は2つ
		switch(key){
			case 'new':
				return item['new']									//item[new]==trueを省略して表示している
				break;
			case 'brand':											//caseがbrandでも同じ処理
			case 'category':
					return item[key] == search_value						//item[key]つまりitem.jsの各商品のkategoryと書かれた＝のものがvalueと一致したものだけを返します
					break;
			case 'freeword':
					return freewords.find(function(freeword){				//findは配列を一つ一つ見て、条件に合うものの1番目を返してください
						return item[freeword].indexOf(decodeURI(param_value)) !== -1			//item[freeword]の中にバリューがないばあいのparam_valueを入れる。含まれていたら、-1以外が返る　
					});
					break;
			case 'price':
					return item['price'] <= search_value					//search_valueより小さければそのitemをリターンする
					break;

					
			}

		}); 
		searchWordShow();
		return items;							//最後にitemsを返す
	
	}
// 【エンコードとデコードの違い】

// ■ エンコード（encode）：
// → データを特定の形式に変換すること（例：日本語 → %記号付き）

// ■ デコード（decode）：
// → エンコードされたデータを元に戻すこと（例：%記号 → 日本語）

// ■ よく使う場面：
// ・URLで日本語や記号を使いたいとき
// ・画像やファイルデータを文字列に変換して通信するとき（Base64など）

// ■ JavaScriptの例：
// encodeURIComponent("あ") → "%E3%81%82"
// decodeURIComponent("%E3%81%82") → "あ"

// 【%E3%81%82 の意味】

// ■ %E3%81%82 は、ひらがなの「 あ 」を UTF-8 + URLエンコードした表記

// ■ 内訳：
// ・「あ」のUTF-8表現 → 16進数で E3 81 82
// ・それを %E3%81%82 というURL安全な文字列に変換した

// ■ なぜ使う？
// ・URLにそのまま日本語を入れると壊れる
// ・だから encodeURIComponent() を使って安全な文字列にする

// ■ 戻すときは decodeURIComponent() を使う


//引数○○を入れたら、操作として
function doneFlash(text) {
		$('body').append(`<div class="flash">${text}</div>`);								//上の方にテキストを表示
		setTimeout(function(){																//リロードをするためのコマンド。カートに追加しましたを消したいんだけど、消すというより、リロードするという操作を加えたい
			location.reload();																//リロードしてください
		}, 2000);																			//2s後に
	}





//引数（ローカルストレージに入れたいid）を入れたら、返り値はなく、その値がローカルストレージに入り、重複していたら、そのままという所rがされる
function storageControl(id,storage_type) {
		let storage_data = JSON.parse(localStorage.getItem(`ninco_${storage_type}`));			//localStorage.getItem(`ninco_${storage_type}`)でローカルストレージに入って、（）内がキーとなる値を取得する。
																								//JSON.parse() で配列に戻す※ローカルストレージにデータを保存するときは必ず「文字列」として保存される
		id = Number(id);																		//idを文字列ではなく整数の形にしていれる
		if( storage_data == null ){																//最初なら（最初はもちろん何も入っていない(=null)）
		 	storage_data = [id];																//[]でいれいているから、配列として入れてくださいと言っている
		 }else{																					//二回目以降
		 	if( storage_data.indexOf(id) !== -1 ){												//同じ文字が入っていた場合
		 		storage_data.splice(storage_data.indexOf(id), 1);								//重複したモノを配列内のその要素を削除する（splice）,1は一つ消しなさいという意味
		 	}else{
		 		storage_data.push(id);															//strage_dataにidを要素として配列に追加する
		 	}
		 }
		localStorage.setItem(`ninco_${storage_type}`, JSON.stringify(storage_data));				//この一行における（第2引数）（＝バリュー）を（第一引数）という名前（キー）でローカルストレージに入れなさい
																									//配列にしたものを入れる
	}
	

//引数（そのページのid）が入ったら、
function storageSaveJudge(id, storage_type) {
		let storage_data = JSON.parse(localStorage.getItem(`ninco_${storage_type}`));		//ローカルストレージに入って、ninco_cartやninco_favがキーとなる配列を取得する
		id = Number(id);														//idを整数にする
		if( storage_data !== null ){											//ストレージデータに値があったらtrueを返す。				
			return storage_data.indexOf(id) !== -1;
		}
	}

//カートに入れたアイテムを生成
	const cart_storage = JSON.parse(localStorage.getItem('ninco_cart'));		//ローカルストレージに入って、ninco_cartがキーとなる配列を取得し、cart_storageに代入
	if( cart_storage !== null ){												//カートストレージに何かがあったら	
		let cart_price = 0;														//合計金額の初期値0
		const cart_items = item_data.filter(function(item) {					//item_data.js野中にフィルターをかけたものを入れる
			if( cart_storage.indexOf(item['id']) !== -1 ){						//もしカートストレージの中の配列と一致するものがあったら
				cart_price += item['price'];									//priceを足していく
				return item;													//そのitem_dataを入れなさい
			}
		});

//カートの合計金額を出力
		$('.cart-total-price').text(cart_price + '円');								//HTMLから.cart-total-priceを持ってきて、cart_price + '円'というテキストを追加
//カートの合計点数を計算
		$('.cart-batch, .cart-total-num').text(cart_storage.length);			//カートの右上のオレンジの部分（cart-batch）とモーダルの部分cart-total-numに配列数を代入
//カートに何mは言ってなかったらオレンジの〇を消す
		if( cart_storage.length <= 0 ){
			$('.cart-batch').hide();
		}
//カートアイテムの表示
	$('#cart-list').append(createDom(cart_items, true));								//cart_itemsからドムを創る
	}else{
		$('.cart-batch').hide();												//カートに何mは言ってなかったらオレンジの〇を消す
	}





// ここから関数を使うフェーズが多いと考えていい





	//TOPのスライダー
	$('.top-slider').slick({									//$('.top-slider')はセレクタ、どこをコーディングするかを示す（HTML内のクラスを使う）.slickはメソッド、何をするかを示す。今回はトップスライダ処理
		arrows:true,				//矢印表示
		autoplay:true,				//オートでやるよ
		dots:true,					//ドットを入れる
		speed:1500,	
		easing:'swing',				//動きかた
		centerMode:true,			//センターにくる
		centerPadding:'25%',
		prevArrow:'<div class="slide-btn prev-btn"></div>',
		nextArrow:'<div class="slide-btn next-btn"></div>',
		responsive:[
			{
				breakpoint:768,
				settings:{
					centerPadding:'0%',
					slidesToShow:1,
					slidesToScroll:1,
				}
			}
		]
	});
	// ハンバーガーメニュー
	$('.menu-trigger').on('click', function() {
		$(this).toggleClass('is-active');
		$('.header-links').toggleClass('is-active');
	});

	// サイズの選択
	$('.item-size-list li').on('click', function() {
		const select_size = $(this).text();						//押した要素（今回で言うとli）におけるテキストがselect_sizeに入る
		$(this).addClass('is-active');							//クリックしたらアドクラス（is-active）
		$(this).siblings('li').removeClass('is-active');		//他のやつからis-activeを消す
		$('.item-size-select span').text(select_size);			//spanタグの中にテキストであるselect_sizeを入れる
	});

	// レビュー
	let review_num = 0;
	$('.review li').on('click', function() {
		if( review_num == $('.review li').index(this) + 1 ){	//indexとは何番目か？を意味する、もし押した星が同じ星なら
			$('.review li').removeClass('is-active');
			review_num = 0;										//全てのクラスからis-activeを取り除き、review_numを初期化する
		}else{
			review_num = $('.review li').index(this) + 1;		//その押したインデックスの数+1される
			$('.review li').removeClass('is-active');			//全てのクラスからis-activeを取り除き、review_numを初期化する
			$(`.review li:lt('${review_num}')`).addClass('is-active');		//リストの最初からreview_num番目までのクラスを変更
		}
	});
	
	//アイテム詳細説明文アコーディオン
	$('[data-accordion="trigger"]').on('click', function() {//[data-accordion="trigger"]がクリックされたら
		$(this).toggleClass('is-active');
		$(this).next().slideToggle();						//thisの次（target）を押すとアコーディオンが動く
	});

	//スマホ時のサイドバー開閉
	$('.sidebar-title').on('click',function(){
		$(this).toggleClass('is-active');
	  $(this).next('.sidebar-body').stop().toggle();
	});

	let item_list_pickup = createDom(pickUpShuffle(item_data));				//item_data.jsのitem_dataよpickUpShuffleに行ってきなさい
	$('[data-item-list="pickup"]').append(item_list_pickup);				//画面表示

	$('[data-more-btn="brand"]').on('click',function(){
		moreControl($(this),3);
	});
	$('[data-more-btn="items"]').on('click',function(){
		moreControl($(this),10);
	});

	//フォーカス操作（ワード検索の時に枠を大きくする）、cssにおける.word-search.is-cursorと複合して使う

	$('.word-search').focus(function(){
		$(this).addClass('is-cursor'); 
	}).blur(function(){						//blur=離れたら
		$(this).removeClass('is-cursor');	//is-consorを外す
	});

	//カートモーダルの表示
	$('.controls-cart').on('click', function(e){					//eはイベントの略、例えば今回は.controls-cart は <a href="#"> など、リンク要素になっているはず。
																	// 普通ならクリックするとページが最上部にスクロールする or ページが更新される。
		e.preventDefault();											//イベントが起こることを防ぐ
		$('.modal-wrap').fadeToggle();								//.modal-wrapのdisplay noneをなくし、フェードして表示させる
		$('.menu-trigger, .header-links').removeClass('is-active');	//スマホ画面からするとカートモーダルが出ているときハンバーガーメニューはハンバーガー状態になっているし、ハンバーガーの中身は消えている
	});

	//カートモーダルを閉じる
	$('.modal-close, .modal-wrap').on('click', function(e){
		$('.modal-wrap').fadeOut();									////.modal-wrapのdisplay noneをつけて、フェードして非表示にする
	});

	//カートに追加
	$('.btn--cart').on('click', function(){										//ボタンカートをクリックしたら
	const item_id = $(this).parents('.item-detail').attr('data-item-id');		//クリックされた要素（this）の親要素のうち、クラスが .item-detail の要素から data-item-id 属性の値を取得し、それを変数 item_id
	storageControl(item_id, 'cart');											//関数を呼び出し、
		 if( storageSaveJudge(item_id, 'cart') ){
		 	doneFlash('カートに追加しました。');
		 }else{
		 	doneFlash('カートから外しました。');
		 }

	});


	//カートからアイテムを削除
	$('body').on('click', '.cart-delate', function(){
		if( confirm('本当に削除して良いですか?') ){						//警告として本当に削除して良いですか?と表示し、それがtrueなら
			const item_id = $(this).parents('[data-item-id]').attr('data-item-id');//cart-delateの親要素の[data-item-id]のdata-item-idの値をitem_idに入れ、
			storageControl(item_id, 'cart');										//それを引数として関数に入れると削除される（カートに追加するボタンを2回押すと削除されるよね）
			setTimeout(function(){													//リロード
				location.reload();
			}, 200);
		}
	});

	//購入ボタンを押したときの処理
	$('.btn--buy').on('click', function(){
		if( confirm('購入して良いですか?') ){							//警告として本当に削除して良いですか?と表示し、それがtrueなら
			localStorage.removeItem('ninco_cart');						//ローカルストレージを0にする
			alert('購入しました！');						
		}
	});

	

	//お気に入りに追加（カートに追加の第2引数が変わっただけ）
	$('.btn--fav').on('click', function(){
		const item_id = $(this).parents('.item-detail').attr('data-item-id');
		storageControl(item_id, 'fav');

		if( storageSaveJudge(item_id, 'fav') ){
			doneFlash('お気に入りに追加しました。');
		}else{
			doneFlash('お気に入りから外しました。');
		}

	});

	//お気に入り欄に表示

	const fav_storage = JSON.parse(localStorage.getItem('ninco_fav'));						//まずはローカルストレージのninco_favを取ってきてfav_storageに入れる
	if( fav_storage !== null ){																//あるなら
		const fav_items = item_data.filter(function(item) {									//ローカルストレージの中にあるfav_storageというキーをもった値をfav_itemsに入れる
			if( fav_storage.indexOf(item['id']) !== -1 ){									//
				return item;
			}
		});
		$('[data-item-list="fav"]').append(createDom(fav_items));							//上でとってきたav_itemsを[data-item-list="fav"]の位置にクリエイトドムする

		
		//お気に入りスライダ
		
		 if( 3 <= fav_storage.length){

		$('[data-item-list="fav"]').slick({
			 arrows:true,
			 autoplay:true,
			 dots:false,
			 speed:1500,
			 easing:'swing',
			slidesToShow:5,
			slidesToScroll:1,
			prevArrow:'<div class="slide-btn prev-btn"></div>',
			nextArrow:'<div class="slide-btn next-btn"></div>',
			 responsive:[
			 	{
			 		breakpoint:768,
			 		settings:{
			 			centerPadding:'0%',
			 			slidesToShow:3,
			 			slidesToScroll:1,
			 		}
			 	}
			 ]
		});
	}
		
		
	}

	
	




	//ここからはページ別





	//商品の出力

	if( page_type == 'page-index' ){										//もし開いているページがindex.htmlなら
		let item_list_new = getItemList('new');								//item_list_newにnewがtlueのものを格納し配列として追加していく
		$('[data-item-list="new"]').append(createDom(item_list_new));		//'[data-item-list="new"]というデータ型のクラスがついたhtmlの<ul>タグの後ろにcreateDomでつくったhtmlの処理（newアイテムの表示）を貼り付ける
		categorys.forEach(function(category){								//カテゴリ配列を全て回す
			let item_list_category = getItemList('category', category);		//青いカテゴリにはこのfor文で回したときのmenなどが入った配列出る。
			item_list_category = createDom(item_list_category);				//とってきたカテゴリの要素を画面に表示するためにhtml化
			$(`[data-item-list="${category}"]`).append(item_list_category);	//heml化したitem_list_categoryを各カテゴリのulの前に追加する
		})
	}

	

	if( page_type == 'page-detail' ){
		 const item_detail = getItemSingle();								//パラメーターからその商品のidを取得し、そのitemの全要素をitem_detailに入れる
		 const storage_types = ['cart', 'fav'];
		 Object.keys(item_detail).forEach(function(key){					//Object.keys()：オブジェクトのキーだけを配列で取得,例えばconst 
																			//	item_detail = {
																			//	name: "白いシャツ",
																			//	price: "3900",
																			//	text: "綿100%のシャツ"
																			//	};なら
																			//	item_detail = ["name", "price", "text"]

		 	$(`[data-item-parts="${key}"]`).text(item_detail[key]);			//配列にした各キーをfor-Eachで回し、そのキーの要素を代入していく
		 });
		 $('#zoom-img').attr('src',`./img/item/${item_detail['id']}.png`); //とってきた写真を入れる	(idはitem_data.jsの各itemのid=数字が入る)
		 $('#zoom-img').attr('data-zoom-image', `./img/item/${item_detail['id']}_l.png`);	//プラグインのための写真を入れる(idはitem_data.jsの各itemのid=数字が入る)
		 $('.item-detail').attr('data-item-id', item_detail['id']);			//detail.htmlにおけるdata-item-idに	入れる(idはitem_data.jsの各itemのid=数字が入る)よって、data-item-id=2のようになる
		 if( !item_detail['new'] ){											//とってきたitemの要素のnewがtlueでないなら
		 	$('.new-label').remove();										//.new-labelを外してくださいね
		 }

			
		storage_types.forEach(function(type){								//storage_typesの要素'cart', 'fav'をそれぞれまわす
			if( storageSaveJudge(item_detail['id'], type) ){
				$(`.btn--${type}`).addClass('is-storage');
			}
		});

		//zoomの実行プラグインコマンド(オプションもつけれる)
		$('[data-zoom-image]').elevateZoom({
			// zoomType:"lens",
			// lensShape:"round"
		});									
	}

	if( page_type == 'page-list' ){
		const item_list = createDom(getItemList(param_key));			//param_key=categoryのついているものをitem_data.jsから持ってきてdomをつくる本来はparam_key,menとなるが、既に取得している、ここに第2引数が入ってないからparam_valueが入る
		$('.sort-list').append(item_list);								//html化して、画面に表示できる状態のitem_listを.sortlistの前に挿入する
		$('.price-select').on('change', function(){						//privce-selectが変わったら
			$('#price-form').submit();									
		});
	}
// 	【フォーム自動送信の送信先】

// ■ 自動送信される先：
// 　→ <form> の action 属性で指定されたURLに送られる（例：action="list.html"）

// ■ 送信内容：
// 　→ <select> や <input> に設定された name / value のペアがURLに付加される
// 　→ 例：?sort=price-asc

// ■ .submit() はユーザーが送信ボタンを押さなくても、JavaScriptでフォーム送信できる命令

//ここから全てのページにおける処理（関数を呼び出す部分）


	


	




});

$(window).on("scroll", function() {

	// ころりん
	if( $(window).scrollTop() > 300 ){
		$('.circle-banner').addClass('is-over');
	}else{
		$('.circle-banner').removeClass('is-over');
	}
	if( $(window).scrollTop() > $('.footer').offset().top - 1000 ){
		$('.circle-banner').removeClass('is-over');
	}

	//フェイドイン
	$('[data-fadeIn]').each(function(index, el) {
		if( $(window).scrollTop() > ( $(el).offset().top - $(window).height() / 2 ) ){
			$(el).addClass('is-over');
		}
	});

});


$(window).on("load", function() {			

	// ローディング
	setTimeout(function() {
		$('.loader').fadeOut();
	},600)
	

});