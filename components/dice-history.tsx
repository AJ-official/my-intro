"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import Image from "next/image"

interface DiceRoll {
  id: string
  timestamp: Date
  diceType: number
  diceCount: number
  results: number[]
  total: number
}

interface DiceHistoryProps {
  history: DiceRoll[]
}

export default function DiceHistory({ history }: DiceHistoryProps) {
  if (history.length === 0) {
    return (
      <Card className="bg-white/90 border-gray-200">
        <CardContent className="text-center py-8">
          <p style={{ color: "#000000" }} className="opacity-70 text-lg">
            まだ履歴がないのだ
          </p>
        </CardContent>
      </Card>
    )
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ja-JP", {
      month: "short",
      day: "numeric",
    })
  }

  // ダイスの目を表示する関数
  const renderDiceValue = (value: number, diceType: number) => {
    // コイントスの場合、カスタム画像を表示
    if (diceType === 2) {
      if (value === 0 || value === 1) {
        return (
          <div className="w-6 h-6 flex items-center justify-center">
            <Image
              src={`/images/coin-${value}.png`}
              alt={value === 1 ? "社（表）" : "丁（裏）"}
              width={24}
              height={24}
              className="w-full h-full object-contain"
            />
          </div>
        )
      }
    }

    // 6面ダイスの場合、カスタム画像を表示
    if (diceType === 6) {
      if (value >= 1 && value <= 6) {
        return (
          <div className="w-6 h-6 flex items-center justify-center">
            <Image
              src={`/images/dice-${value}.png`}
              alt={`${value}の目`}
              width={24}
              height={24}
              className="w-full h-full object-contain"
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
        <div className="w-6 h-6 flex items-center justify-center">
          <Image
            src="/images/dice-1-special.png"
            alt="1の目"
            width={24}
            height={24}
            className="w-full h-full object-contain"
          />
        </div>
      )
    }

    // それ以外の場合は数字を表示
    return value
  }

  return (
    <div className="h-[calc(100vh-300px)] min-h-[400px]">
      <ScrollArea className="h-full pr-4">
        <div className="space-y-3 pb-4">
          {history.map((roll) => (
            <Card key={roll.id} className="bg-white/90 border-gray-200">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className="text-xs bg-gray-100 border-gray-300"
                      style={{ color: "#000000" }}
                    >
                      {roll.diceType === 2 ? "コイン" : `D${roll.diceType}`}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-xs bg-gray-100 border-gray-300"
                      style={{ color: "#000000" }}
                    >
                      {roll.diceCount}個
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-xs opacity-70" style={{ color: "#000000" }}>
                      {formatDate(roll.timestamp)}
                    </p>
                    <p className="text-xs opacity-70" style={{ color: "#000000" }}>
                      {formatTime(roll.timestamp)}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {roll.results.map((result, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-sm bg-gray-200 flex items-center justify-center min-w-[1.5rem]"
                        style={{ color: "#000000" }}
                      >
                        {renderDiceValue(result, roll.diceType)}
                      </Badge>
                    ))}
                  </div>

                  {roll.diceCount > 1 && (
                    <div className="text-center">
                      <Badge className="bg-blue-600 hover:bg-blue-700 text-white">合計: {roll.total}</Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
