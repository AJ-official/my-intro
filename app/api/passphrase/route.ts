import { NextResponse } from "next/server"

export async function GET() {
  // サーバーサイドの環境変数からあいことばを取得
  const passphrase = process.env.SECRET_PASSPHRASE || "あいことばは「いちのぞろめ」なのだ"

  // クライアントに返すレスポンスを作成
  return NextResponse.json({ passphrase })
}
