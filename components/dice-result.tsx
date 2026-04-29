"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface DiceResultProps {
  results: number[]
  total: number
  diceType: number
  diceCount: number
}

export default function DiceResult({ results, total, diceType, diceCount }: DiceResultProps) {
  return (
    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
      <CardHeader className="text-center">
        <CardTitle className="text-green-800">🎯 結果発表！</CardTitle>
        <p className="text-sm text-green-600">
          D{diceType} × {diceCount}個
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 個別の出目 */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-green-700">各ダイスの出目:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {results.map((result, index) => (
              <Badge key={index} variant="secondary" className="text-lg px-3 py-1 bg-white border-2 border-green-300">
                {result}
              </Badge>
            ))}
          </div>
        </div>

        {/* 合計 */}
        {diceCount > 1 && (
          <div className="text-center">
            <p className="text-sm font-medium text-green-700 mb-2">合計:</p>
            <Badge className="text-2xl px-4 py-2 bg-green-600 hover:bg-green-700">{total}</Badge>
          </div>
        )}

        {/* 特別な出目の場合のメッセージ */}
        {results.some((r) => r === diceType) && (
          <div className="text-center">
            <p className="text-sm font-bold text-yellow-600">🌟 最大値が出ました！</p>
          </div>
        )}

        {results.some((r) => r === 1) && (
          <div className="text-center">
            <p className="text-sm font-bold text-blue-600">💫 最小値が出ました！</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
