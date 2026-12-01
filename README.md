# Hybrid Code Lab

1枚の白黒マトリクスをQR Code Model 2とCode 128-CまたはEAN-13の両方で読み取れるようにする実験。

## すぐに使う

GitHub Pagesで公開されているデモ、または手元のHTMLファイルを利用できます。

`index.html` をローカルのブラウザで開くだけ。通信・サーバー不要。
デフォルト例のQRは `https://example.com/`、Code 128 は `123456`。
「EAN-13 試験例」は `4901234567894` に切り替わる。

PNG/SVG/JSONを保存できる。強調表示の赤枠はエクスポートに含まれない。
EAN-13の番号はチェックデジットまで13桁で生成／検証する。
コードの横幅と高さ、ペイロード、誤り訂正レベルによって解が見つからない場合がある。

## ソースと再現性

- `hybrid.js`：QR配置、RS符号、バーコード符号化、GF(2)制約解決
- `demo-template.html` と `build.py`：スタンドアロンHTMLの構築
- `test.js`：7ケース生成、制約・RS・機能パターンを検査
- `verify.py`：ZBarによるPNG読み取り（ctypes）
- `verify_zxing.py`：ZXing-C++によるPNG読み取り（ctypes）
- `reference_check.py`：ReportLabの実装によるRS符号・マトリクスの独立照合
- `baseline.py`：通常のQRにバーコードを単純上書きする比較実験
- `test-ui.js`：HTML内スクリプトのDOM/canvasテストダブルによる検証
- `verification.json`、`verification_zxing.json`、`baseline.json`：検証結果

### テスト実行

Node.js（20以上推奨）、Python 3、Pillow、ReportLab、システムのZBar / ZXing-C++共有ライブラリが必要。ZXing-C++はC APIを含むビルドを使用する。環境により共有ライブラリのパスは変更すること。

```bash
python build.py
node test.js
node test-ui.js

python verify.py code128.json ean13.json code128_short.json code128_long.json ean13_q.json japanese.json code128_h.json
python verify_zxing.py code128.png ean13.png code128_short.png code128_long.png ean13_q.png japanese.png code128_h.png
python reference_check.py code128.json ean13.json code128_short.json code128_long.json ean13_q.json japanese.json code128_h.json
python baseline.py code128.json ean13.json
```

検証済み：Node v24.22.3、Python 3.12.14、ReportLab 4.4.9、環境に搭載されたZBarおよびZXing-C++（libZXing.so.3）。生成されたすべての試験PNGを2実装に渡し、QRデータと一次元コードの内容を照合した。
HTMLのスクリプト起動、プリセット切替、不正なチェックデジットの拒否、キャンバスへの描画内容、領域強調はNodeのテストダブルで検証した。Chromium実行ファイルが環境にないため実ブラウザのレンダリングとファイル保存操作は未検証。スマートフォン標準カメラ、実物印刷も未検証。

### 仕様上の注意

QR本体のデータと終端は保持するが、標準のパディング語0xEC/0x11を変更する。RS符号は調整後のデータに対して正しく生成される。したがって、生成されたコードは完全なISO/IEC 18004規格準拠のコードではなく、今回のデコーダーで読み取れる実験的なハイブリッドコードである。印刷・寸法・GS1規格適合は未検証、決済や商品ラベルでの実運用は推奨しない。

定数表の出典：ReportLab 4.4.9。ReportLabライセンスは `LICENSE-ReportLab.txt` およびHTML・ソース内に収録。QRコードは株式会社デンソーウェーブの登録商標。

## ライセンス

本プロジェクトの独自実装は [MIT License](LICENSE) で公開しています。利用・改変・再配布（商用利用を含む）は、ライセンスの条件に従って可能です。ReportLab由来の定数表などには、引き続き [BSD 3-Clauseライセンス](LICENSE-ReportLab.txt) が適用されます。
