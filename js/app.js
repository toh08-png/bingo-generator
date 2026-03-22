/**
 * BINGO Number Generator Logic
 * 1-75の数字を重複なしでランダムに抽選します。
 */

document.addEventListener('DOMContentLoaded', () => {
    // 状態管理
    let pool = [];
    let drawnNumbers = [];
    let isDrawing = false;
    const MAX_NUMBER = 75;

    // DOM要素
    const currentNumEl = document.getElementById('current-number');
    const prefixEl = document.getElementById('number-prefix');
    const drawBtn = document.getElementById('draw-btn');
    const resetBtn = document.getElementById('reset-btn');
    const boardEl = document.getElementById('bingo-board');
    const cardEl = document.getElementById('current-number-card');

    /**
     * 初期化: 1-75の数字プールとボードを作成
     */
    function init() {
        pool = Array.from({ length: MAX_NUMBER }, (_, i) => i + 1);
        drawnNumbers = [];
        isDrawing = false;
        
        // UI初期化
        currentNumEl.textContent = '--';
        prefixEl.textContent = '';
        drawBtn.disabled = false;
        drawBtn.textContent = '抽選する';
        
        // ボードの生成
        boardEl.innerHTML = '';
        for (let i = 1; i <= MAX_NUMBER; i++) {
            const numDiv = document.createElement('div');
            numDiv.className = 'board-num';
            numDiv.id = `num-${i}`;
            numDiv.textContent = i;
            boardEl.appendChild(numDiv);
        }
    }

    /**
     * 数字に対応するビンゴの文字(B, I, N, G, O)を返す
     */
    function getBingoLetter(num) {
        if (num <= 15) return 'B';
        if (num <= 30) return 'I';
        if (num <= 45) return 'N';
        if (num <= 60) return 'G';
        return 'O';
    }

    /**
     * 抽選処理
     */
    async function drawNext() {
        if (isDrawing || pool.length === 0) return;

        isDrawing = true;
        drawBtn.disabled = true;
        
        // ローリングアニメーション開始
        cardEl.classList.add('rolling');
        
        // 演出用のダミー抽選（約1.5秒）
        const startTime = Date.now();
        const duration = 1500;
        
        while (Date.now() - startTime < duration) {
            const dummy = Math.floor(Math.random() * MAX_NUMBER) + 1;
            currentNumEl.textContent = dummy;
            prefixEl.textContent = getBingoLetter(dummy);
            await new Promise(r => setTimeout(r, 80));
        }

        // 本抽選
        const randomIndex = Math.floor(Math.random() * pool.length);
        const finalNum = pool.splice(randomIndex, 1)[0];
        drawnNumbers.push(finalNum);

        // 結果表示
        cardEl.classList.remove('rolling');
        currentNumEl.textContent = finalNum;
        prefixEl.textContent = getBingoLetter(finalNum);
        
        // ボードを更新
        const boardNumEl = document.getElementById(`num-${finalNum}`);
        if (boardNumEl) {
            boardNumEl.classList.add('drawn');
        }

        // ポップアニメーション適用
        currentNumEl.classList.remove('pop-in');
        void currentNumEl.offsetWidth; // 強制リフロー
        currentNumEl.classList.add('pop-in');

        isDrawing = false;
        
        if (pool.length > 0) {
            drawBtn.disabled = false;
        } else {
            drawBtn.textContent = '終了';
            drawBtn.disabled = true;
        }
    }

    /**
     * リセット処理
     */
    function reset() {
        if (confirm('最初からやり直しますか？')) {
            init();
        }
    }

    // イベントリスナー
    drawBtn.addEventListener('click', drawNext);
    resetBtn.addEventListener('click', reset);

    // キーボード操作対応 (Spaceで抽選)
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !drawBtn.disabled) {
            drawNext();
        }
    });

    // 初回実行
    init();
});
