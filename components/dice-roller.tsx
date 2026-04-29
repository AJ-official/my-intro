"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dices, History, RotateCcw, Twitter } from "lucide-react"
import DiceHistory from "./dice-history"
import Image from "next/image"

interface DiceRoll {
  id: string
  timestamp: Date
  diceType: number
  diceCount: number
  results: number[]
  total: number
}

const DICE_TYPES = [2, 4, 6, 8, 10, 12, 20, 100]

// エージェイのセリフ集（「君」を使わない応援セリフ、50種類）
const AGAY_QUOTES = [
  // 最大値が出た時のセリフ
  "わあ！最大値なのだ！すごいのだ！",
  "やったね！完璧な出目なのだ！",
  "最高の結果なのだ！ボクも嬉しいのだ！",
  "すばらしい！さすがなのだ！",
  "パーフェクト！ボクの心も踊ってるのだ！",
  "奇跡の最大値なのだ！応援してるのだ！",
  "きゃー！最高の出目なのだ！感動したのだ！",
  "この運の強さに、ボクもびっくりなのだ！",
  "おめでとうなのだ！最高なのだ！",
  "こんな素敵な出目、ボクも初めて見たのだ！",

  // 最小値が出た時のセリフ
  "大丈夫なのだ！次はきっといい出目が出るのだ！",
  "最小値も大切な結果なのだ！ボクは信じてるのだ！",
  "大丈夫なのだ！ボクがついてるから安心なのだ！",
  "大丈夫なのだ！次は絶対いいことあるのだ！",
  "最小値だって立派な出目なのだ！頑張れなのだ！",
  "落ち込まないでほしいのだ！ボクが応援してるのだ！",
  "今度はきっと素敵な結果になるのだ！",
  "最小値から始まる冒険もあるのだ！",
  "悲しいのだ！ボク、泣きそうなのだ！",
  "次のダイスで挽回なのだ！ボクが見守ってるのだ！",

  // 中間値が出た時のセリフ
  "いい感じの出目なのだ！らしい結果なのだ！",
  "バランスのとれた素敵な出目なのだ！",
  "この出目、ボクのお気に入りなのだ！",
  "安定した結果なのだ！頼りになるのだ！",
  "ちょうどいい出目なのだ！ボクも満足なのだ！",
  "センスが光る出目なのだ！",
  "この数字、とっても縁起がいいのだ！",
  "うん、うん！これも素敵な結果なのだ！",
  "これから、これから。次はもっとすごい出目なのだ！",
  "この出目で新しい冒険が始まるのだ！",

  // 複数ダイスの時のセリフ
  "たくさんのダイスが踊ってるのだ！楽しいのだ！",
  "みんなで力を合わせた結果なのだ！",
  "ダイスたちが応援してるのだ！",
  "こんなにたくさんの出目、ボクもワクワクなのだ！",
  "全部のダイスが味方なのだ！",
  "ダイスの大合唱なのだ！素敵な音色なのだ！",
  "みんなで作った奇跡の結果なのだ！",
  "ダイスファミリーの絆を感じるのだ！",
  "こんなに賑やかなダイスロール、初めて見たのだ！",
  "全員集合の素晴らしい結果なのだ！",

  // ゾロ目が出た時のセリフ（新規追加）
  "わぁ！ゾロ目なのだ！すごく珍しいのだ！",
  "ゾロ目が出たのだ！とっても幸運なのだ！",
  "ぞろぞろ〜！素敵な数字の並びなのだ！",
  "ゾロ目は特別な意味があるのだ！おめでとうなのだ！",
  "ゾロ目は縁起がいいのだ！ラッキーなのだ！",
  "ボクの大好きなゾロ目なのだ！嬉しいのだ！",
  "ゾロ目パワー全開なのだ！素晴らしいのだ！",
  "ゾロ目は奇跡の証なのだ！特別な日になるのだ！",
  "ゾロ目は願いが叶うしるしなのだ！",
  "ゾロ目ダイスマスターなのだ！すごいのだ！",

  // コイントス単体用のセリフ（50-59）
  "きらり〜ん！コインがひらりと舞ったのだ！",
  "くるくる〜！コインの舞踊を見てるのだ！",
  "ぴかぴか〜！コインが光ってるのだ！素敵なのだ！",
  "ひらり〜ん！コインさんお疲れ様なのだ！",
  "わくわく〜！コインの結果にドキドキなのだ！",
  "きゃー！コインがくるくる回って楽しいのだ！",
  "ふわり〜ん！コインが空中でダンスしてるのだ！",
  "ぴょんぴょん〜！ボクもコインと一緒に踊りたいのだ！",
  "きらきら〜！コインの輝きに心がときめくのだ！",
  "うふふ〜！コインさんと仲良しになれた気がするのだ！",

  // コイントス全揃い用のセリフ（60-69）
  "きゃー！全部揃ったのだ！奇跡なのだ〜！",
  "わあああ！コインちゃんたちが手を繋いだのだ！",
  "すっごーい！みんな同じ向きなのだ！感動なのだ〜！",
  "やったやった〜！コインの大合唱なのだ！",
  "ぴかぴか〜ん！全部キラキラ揃って美しいのだ！",
  "うわあああ！こんな素敵な光景初めて見たのだ〜！",
  "きゃっきゃ〜！コインさんたちの絆を感じるのだ！",
  "わくわくが止まらないのだ〜！全揃いは宝物なのだ！",
  "ひゃー！コインマジック成功なのだ〜！すごすぎるのだ！",
  "ぴょんぴょん〜！嬉しすぎてボクも跳ねちゃうのだ〜！",
]

export default function DiceRoller() {
  // 既存のstate定義の前に追加
  const shakeKeyframes = `
  @keyframes shake {
    0% { transform: rotate(-3deg) translateX(-2px); }
    100% { transform: rotate(3deg) translateX(2px); }
  }
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes numberSpin {
    0% { transform: rotateY(0deg); opacity: 1; }
    25% { transform: rotateY(90deg); opacity: 0.3; }
    50% { transform: rotateY(180deg); opacity: 1; }
    75% { transform: rotateY(270deg); opacity: 0.3; }
    100% { transform: rotateY(360deg); opacity: 1; }
  }
`

  // useEffectでスタイルを動的に追加
  useEffect(() => {
    const styleElement = document.createElement("style")
    styleElement.textContent = shakeKeyframes
    document.head.appendChild(styleElement)

    return () => {
      document.head.removeChild(styleElement)
    }
  }, [])
  const [selectedDiceType, setSelectedDiceType] = useState(6)
  const [diceCount, setDiceCount] = useState(1)
  const [currentResults, setCurrentResults] = useState<number[]>([1]) // 初期値を設定
  const [isRolling, setIsRolling] = useState(false)
  const [history, setHistory] = useState<DiceRoll[]>([])
  const [activeTab, setActiveTab] = useState("roller")
  const [currentQuote, setCurrentQuote] = useState("")
  const [secretPassphrase, setSecretPassphrase] = useState("")

  // APIからあいことばを取得
  useEffect(() => {
    async function fetchPassphrase() {
      try {
        const response = await fetch("/api/passphrase")
        const data = await response.json()
        setSecretPassphrase(data.passphrase)
      } catch (error) {
        console.error("あいことばの取得に失敗しました:", error)
        // エラー時のフォールバック
        setSecretPassphrase("ごめんなのだ。あいことばの取得に失敗しのだ")
      }
    }

    fetchPassphrase()
  }, [])

  // 履歴をlocalStorageから読み込み
  useEffect(() => {
    const savedHistory = localStorage.getItem("dice-history")
    if (savedHistory) {
      const parsedHistory = JSON.parse(savedHistory).map((roll: any) => ({
        ...roll,
        timestamp: new Date(roll.timestamp),
      }))
      setHistory(parsedHistory)
    }
  }, [])

  // 履歴をlocalStorageに保存
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem("dice-history", JSON.stringify(history))
    }
  }, [history])

  // ダイス数が変更された時に結果配列を調整
  useEffect(() => {
    if (currentResults.length !== diceCount) {
      const newResults = Array.from({ length: diceCount }, (_, i) => currentResults[i] || 1)
      setCurrentResults(newResults)
    }
  }, [diceCount, currentResults])

  // ゾロ目かどうかをチェック
  const isDoubles = (results: number[]) => {
    if (results.length <= 1) return false
    return results.every((val) => val === results[0])
  }

  // 特別な条件（6面ダイス6個で全てのゾロ目）をチェック
  const isSpecialCondition = (diceType: number, diceCount: number, results: number[]) => {
    return diceType === 6 && diceCount === 6 && results.length === 6 && results.every((val) => val === results[0])
  }

  const rollDice = () => {
    setIsRolling(true)
    setCurrentQuote("") // セリフをリセット

    // アニメーション効果のため少し待機
    setTimeout(() => {
      const results = Array.from({ length: diceCount }, () => {
        if (selectedDiceType === 2) {
          // コイントスの場合は0または1
          return Math.floor(Math.random() * 2)
        } else {
          // 通常のダイスの場合は1から面数まで
          return Math.floor(Math.random() * selectedDiceType) + 1
        }
      })

      const newRoll: DiceRoll = {
        id: Date.now().toString(),
        timestamp: new Date(),
        diceType: selectedDiceType,
        diceCount: diceCount,
        results: results,
        total: results.reduce((sum, result) => sum + result, 0),
      }

      setCurrentResults(results)
      setHistory((prev) => [newRoll, ...prev.slice(0, 99)]) // 最新100件まで保持
      setIsRolling(false)

      // 出目に応じたセリフを選択
      let selectedQuote = ""
      const hasMaxValue = results.some((r) => r === selectedDiceType)
      const hasMinValue = results.some((r) => r === 1)
      const hasDoubles = isDoubles(results)
      const isSpecial = isSpecialCondition(selectedDiceType, diceCount, results)
      const allMaxValue = results.every((r) => r === selectedDiceType)
      const allMinValue = results.every((r) => r === 1)

      if (isSpecial) {
        // 特別な条件：6面ダイス6個で全てのゾロ目
        // APIから取得したあいことばを使用
        selectedQuote = secretPassphrase
      } else if (selectedDiceType === 2) {
        // コイントス専用のセリフ選択
        if (diceCount > 1 && (results.every((r) => r === 0) || results.every((r) => r === 1))) {
          // 複数コイントスで全て揃った場合（60-69）
          const quoteCategory = AGAY_QUOTES.slice(60, 70)
          selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
        } else {
          // 単体コイントスまたは揃わなかった場合（50-59）
          const quoteCategory = AGAY_QUOTES.slice(50, 60)
          selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
        }
      } else if (hasDoubles && diceCount > 1) {
        // ゾロ目が出た時のセリフ（40-49）
        const quoteCategory = AGAY_QUOTES.slice(40, 50)
        selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
      } else if (diceCount > 1) {
        // 複数ダイスの場合
        if (allMaxValue) {
          // 全て最大値の場合
          const quoteCategory = AGAY_QUOTES.slice(0, 10)
          selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
        } else if (allMinValue) {
          // 全て最小値の場合
          const quoteCategory = AGAY_QUOTES.slice(10, 20)
          selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
        } else {
          // その他の複数ダイス
          const quoteCategory = AGAY_QUOTES.slice(30, 40)
          selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
        }
      } else {
        // 単体ダイスの場合
        if (hasMaxValue) {
          // 最大値が出た時のセリフ（0-9）
          const quoteCategory = AGAY_QUOTES.slice(0, 10)
          selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
        } else if (hasMinValue) {
          // 最小値が出た時のセリフ（10-19）
          const quoteCategory = AGAY_QUOTES.slice(10, 20)
          selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
        } else {
          // 中間値が出た時のセリフ（20-29）
          const quoteCategory = AGAY_QUOTES.slice(20, 30)
          selectedQuote = quoteCategory[Math.floor(Math.random() * quoteCategory.length)]
        }
      }

      setCurrentQuote(selectedQuote)
    }, 1000)
  }

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem("dice-history")
  }

  const total = currentResults.reduce((sum, result) => sum + result, 0)

  // getRandomDiceValue関数を renderDiceValue関数の前に追加:
  const getRandomDiceValue = (diceType: number) => {
    if (diceType === 2) {
      // コイントスの場合は0または1
      return Math.floor(Math.random() * 2)
    } else {
      // 通常のダイスの場合は1から面数まで
      return Math.floor(Math.random() * diceType) + 1
    }
  }

  // ダイスの目を表示する関数
  const renderDiceValue = (value: number, diceType: number) => {
    // コイントスの場合、カスタム画像を表示
    if (diceType === 2) {
      if (value === 0 || value === 1) {
        return (
          <div className="w-full h-full flex items-center justify-center">
            <Image
              src={`/images/coin-${value}.png`}
              alt={value === 1 ? "社（表）" : "丁（裏）"}
              width={40}
              height={40}
              className={`w-full h-full object-contain ${isRolling ? "animate-[numberSpin_0.6s_linear_infinite]" : ""}`}
              style={{
                transformStyle: "preserve-3d",
              }}
            />
          </div>
        )
      }
    }

    // 6面ダイスの場合、カスタム画像を表示
    if (diceType === 6) {
      if (value >= 1 && value <= 6) {
        return (
          <div className="w-full h-full flex items-center justify-center">
            <Image
              src={`/images/dice-${value}.png`}
              alt={`${value}の目`}
              width={40}
              height={40}
              className={`w-full h-full object-contain ${isRolling ? "animate-[spin_0.5s_linear_infinite]" : ""}`}
            />
          </div>
        )
      }
    }

    // 4面、8面、10面、12面、20面、100面ダイスの1の目の場合、特別な画像を表示
    if (
      (diceType === 4 || diceType === 8 || diceType === 10 || diceType === 12 || diceType === 20 || diceType === 100) &&
      value === 1
    ) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <Image
            src="/images/dice-1-special.png"
            alt="1の目"
            width={40}
            height={40}
            className={`w-full h-full object-contain ${isRolling ? "animate-[spin_0.5s_linear_infinite]" : ""}`}
          />
        </div>
      )
    }

    // それ以外の場合は数字を表示（ローディング時は回転アニメーション付き）
    return (
      <span
        className={`text-lg font-bold ${isRolling ? "animate-[spin_0.5s_linear_infinite]" : ""}`}
        style={{
          color: "#000000",
          display: "inline-block",
        }}
      >
        {isRolling ? getRandomDiceValue(diceType) : value}
      </span>
    )
  }

  return (
    <div className="max-w-md mx-auto space-y-2 md:space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-[#d8d8d8]">
          <TabsTrigger
            value="roller"
            className="flex items-center gap-2 text-gray-800 data-[state=active]:text-gray-900 data-[state=active]:bg-white/90"
          >
            <Dices className="w-4 h-4" />
            ダイス
          </TabsTrigger>
          <TabsTrigger
            value="history"
            className="flex items-center gap-2 text-gray-800 data-[state=active]:text-gray-900 data-[state=active]:bg-white/90"
          >
            <History className="w-4 h-4" />
            履歴
          </TabsTrigger>
          <TabsTrigger
            value="credits"
            className="flex items-center gap-2 text-gray-800 data-[state=active]:text-gray-900 data-[state=active]:bg-white/90"
          >
            ≡ その他
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roller" className="space-y-4">
          {/* ダイス設定とボタンのカード（縦に拡張） */}
          <Card className="bg-[#B3D4DC] border-gray-200">
            <CardContent className="p-4 space-y-3 md:p-6 md:space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* ダイスの種類 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: "#000000" }}>
                    ダイスの種類
                  </label>
                  <Select
                    value={selectedDiceType.toString()}
                    onValueChange={(value) => setSelectedDiceType(Number(value))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DICE_TYPES.map((sides) => (
                        <SelectItem key={sides} value={sides.toString()}>
                          {sides === 2 ? "コイントス(裏/表)" : `${sides}面ダイス (d${sides})`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* ダイスの数 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: "#000000" }}>
                    ダイスの数
                  </label>
                  <Select value={diceCount.toString()} onValueChange={(value) => setDiceCount(Number(value))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((count) => (
                        <SelectItem key={count} value={count.toString()}>
                          {count}個
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* 大きなダイスロールボタン */}
              <div className="flex justify-center py-1 md:py-2">
                <button
                  onClick={rollDice}
                  disabled={isRolling}
                  className="relative overflow-hidden rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-70 disabled:hover:scale-100 max-w-full drop-shadow-lg md:drop-shadow-2xl"
                  style={{ background: "transparent", border: "none" }}
                >
                  {isRolling ? (
                    <Image
                      src="/images/dice-roll-loading.png"
                      alt="振っています"
                      width={500}
                      height={125}
                      className="w-full h-auto max-w-[400px] max-h-[100px] md:w-[500px] md:h-[125px] object-contain"
                      priority
                    />
                  ) : (
                    <Image
                      src="/images/dice-roll-button.png"
                      alt="ダイスロール"
                      width={500}
                      height={125}
                      className="w-full h-auto max-w-[400px] max-h-[100px] md:w-[500px] md:h-[125px] object-contain"
                      priority
                    />
                  )}
                </button>
              </div>
            </CardContent>
          </Card>

          {/* 結果とエージェイの表示エリア */}
          <div className="relative">
            {/* デスクトップ表示（md以上） */}
            <div className="hidden md:block">
              {/* 左側：シンプルな結果表示 */}
              <div className="w-3/5">
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6 space-y-4">
                    {/* 出目の数字を表示 */}
                    <div className="flex flex-wrap gap-3 justify-center">
                      {currentResults.map((result, index) => (
                        <div key={index} className="flex flex-col items-center">
                          <div className="w-12 h-12 border-2 border-gray-400 rounded-md flex items-center justify-center bg-white">
                            {renderDiceValue(result, selectedDiceType)}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* 合計表示 */}
                    <div className="text-center">
                      <p className="text-lg font-medium" style={{ color: "#000000" }}>
                        合計: {total}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 右側：エージェイ（固定位置、小さくして右寄せ） */}
              <div className="absolute right-[-60px] top-0 z-10 w-80">
                <div className={`flex flex-col items-center ${isRolling ? "" : ""}`}>
                  <Image
                    src="/images/agay-character.png"
                    alt="エージェイ - ダイスを抱えた可愛いマスコットキャラクター"
                    width={250}
                    height={250}
                    className={`drop-shadow-[0_15px_15px_rgba(0,0,0,0.3)] transition-transform duration-300 cursor-pointer hover:scale-105 ${
                      isRolling ? "animate-[shake_0.5s_ease-in-out_infinite_alternate]" : ""
                    }`}
                    style={{
                      transformOrigin: "center bottom",
                    }}
                    onClick={rollDice}
                    priority
                  />

                  {/* エージェイのセリフ（エージェイの足元近くに表示） */}
                  {currentQuote && (
                    <div className="absolute top-44 left-[-180px] w-60 max-w-[250px] z-20">
                      <div className="bg-[#FFFFF9] border-2 border-gray-300 rounded-lg px-5 py-4 shadow-lg relative">
                        <p className="text-lg font-medium text-center leading-relaxed" style={{ color: "#000000" }}>
                          {currentQuote}
                        </p>
                        {/* 吹き出しの三角形（大きくして右側に配置） */}
                        <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-[#FFFFF9]"></div>
                        <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-gray-300"></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* モバイル表示（md未満） - 横並びレイアウト */}
            <div className="md:hidden">
              <div className="flex items-start gap-2 relative">
                {/* 左側：結果表示 */}
                <div className="flex-1">
                  <Card className="bg-white border-gray-200">
                    <CardContent className="p-3 space-y-3">
                      {/* 出目の数字を表示（グリッド形式） */}
                      <div className="flex flex-wrap gap-2 justify-center">
                        {currentResults.map((result, index) => (
                          <div
                            key={index}
                            className="w-10 h-10 border-2 border-gray-400 rounded-md flex items-center justify-center bg-white"
                          >
                            {renderDiceValue(result, selectedDiceType)}
                          </div>
                        ))}
                      </div>

                      {/* 合計表示 */}
                      <div className="text-center">
                        <p className="text-base font-medium" style={{ color: "#000000" }}>
                          合計: {total}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* 右側：エージェイ */}
                <div className={`flex-shrink-0 relative ${isRolling ? "" : ""}`}>
                  <Image
                    src="/images/agay-character.png"
                    alt="エージェイ - ダイスを抱えた可愛いマスコットキャラクター"
                    width={160}
                    height={160}
                    className={`drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] transition-transform duration-300 cursor-pointer hover:scale-105 ${
                      isRolling ? "animate-[shake_0.5s_ease-in-out_infinite_alternate]" : ""
                    }`}
                    style={{
                      transformOrigin: "center bottom",
                    }}
                    onClick={rollDice}
                    priority
                  />
                </div>
              </div>

              {/* セリフ（エージェイの足元に配置） */}
              {currentQuote && (
                <div className="mt-2 flex justify-center">
                  <div className="w-full max-w-xs">
                    <div className="bg-[#FFFFF9] border-2 border-gray-300 rounded-lg px-3 py-2 shadow-lg relative">
                      <p className="text-sm font-medium text-center leading-tight" style={{ color: "#000000" }}>
                        {currentQuote}
                      </p>
                      {/* 吹き出しの三角形（上向き） */}
                      <div className="absolute -top-2 right-8 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-[#FFFFF9]"></div>
                      <div className="absolute -top-3 right-8 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-300"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold" style={{ color: "#FFFFFF" }}>
              出目の履歴
            </h3>
            {history.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearHistory}
                className="flex items-center gap-1 bg-transparent"
              >
                <RotateCcw className="w-4 h-4" />
                クリア
              </Button>
            )}
          </div>
          <DiceHistory history={history} />
        </TabsContent>
        <TabsContent value="credits" className="space-y-4">
          <Card className="bg-white border-gray-200">
            <CardHeader>{/* バージョン情報を削除 */}</CardHeader>
            <CardContent className="space-y-6">
              {/* ダイス屋さんのクエスト */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-center" style={{ color: "#000000" }}>
                  ダイス屋さんのクエスト
                </h3>
                <div className="flex justify-center mb-3">
                  <Image
                    src="/images/quest-nft.png"
                    alt="6面ダイス6個で1のゾロ目クエスト - 記念NFT"
                    width={250}
                    height={250}
                    className="rounded-lg shadow-md"
                  />
                </div>
                <div className="text-sm leading-relaxed" style={{ color: "#000000" }}>
                  <p className="mb-2">６面ダイスを６個ふってゾロ目をそろえるのだ！</p>
                  <p className="mb-2">
                    「111111」、「222222」、「333333」、「444444」、「555555」、「666666」
                    のどれかが出たら記念NFTをGET。ゾロ目の場合に表示されるセリフがあいことばになっているのだ。がんばってほしいのだ！
                  </p>
                  <p>
                    記念NFTを受け取れるサイトはこちら→
                    <a
                      href="https://www.mintrally.xyz/ja/events/931"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      https://www.mintrally.xyz/ja/events/931
                    </a>
                  </p>
                </div>
              </div>

              {/* オリジナルダイス */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-center" style={{ color: "#000000" }}>
                  オリジナルダイス
                </h3>
                <div className="flex justify-center mb-3">
                  <Image
                    src="/images/original-dice.png"
                    alt="エージェイオリジナルダイス"
                    width={250}
                    height={250}
                    className="rounded-lg shadow-md"
                  />
                </div>
                <div className="text-sm leading-relaxed" style={{ color: "#000000" }}>
                  <p className="mb-2">アプリで使用しているダイスを販売中なのだ！</p>
                  <p>
                    BOOTHにて販売中→
                    <a
                      href="https://ajofficial.booth.pm/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      https://ajofficial.booth.pm/
                    </a>
                  </p>
                </div>
              </div>

              {/* アプリ制作者 */}
              <div className="text-center">
                <h3 className="text-lg font-bold mb-4" style={{ color: "#000000" }}>
                  アプリ制作者
                </h3>
                <div className="flex justify-center mb-4">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-300">
                    <img src="/images/aj-avatar.jpg" alt="A.J.のアバター" className="w-full h-full object-cover" />
                  </div>
                </div>

                <p className="text-base leading-relaxed mb-4" style={{ color: "#000000" }}>
                  このアプリは <span className="font-bold text-black">A.J.</span> によって制作されました。
                </p>

                <div className="flex justify-center mb-6">
                  <a
                    href="https://x.com/JanadoNovel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200"
                    style={{ color: "#000000" }}
                  >
                    <Twitter className="w-4 h-4" />
                    <span>ご感想・ご連絡はこちら</span>
                  </a>
                </div>
              </div>

              {/* バージョン情報（一番下に移動） */}
              <div className="text-center pt-4 border-t border-gray-200">
                <p className="text-sm font-light" style={{ color: "#000000" }}>
                  ver.0.5.3
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
