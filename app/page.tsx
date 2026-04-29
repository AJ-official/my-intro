"use client"

import { useEffect } from "react"
import Image from "next/image"
import DiceRoller from "@/components/dice-roller"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Dices } from "lucide-react"

export default function Home() {
  useEffect(() => {
    // スクロールアニメーションのためのIntersection Observerの設定
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.2, // 要素が20%表示されたら発火
    }

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show")
          observer.unobserve(entry.target) // 一度表示されたら監視を解除
        }
      })
    }, observerOptions)

    // 監視対象の要素を取得してObserverに登録
    const hiddenElements = document.querySelectorAll(".hidden")
    hiddenElements.forEach((el) => observer.observe(el))

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  return (
    <>
      <header className="hero">
        <div className="hero-content fade-in">
          <div className="avatar-container">
            <img src="/avatar.jpg" alt="A.J. Avatar" className="avatar" />
          </div>
          <h1 className="name">A.J.</h1>
          <p className="subtitle">Creative Illustrator</p>
        </div>
      </header>

      <main>
        <section className="about section hidden">
          <h2 className="section-title">About Me</h2>
          <div className="card-container">
            <div className="card">
              <div className="icon">✨</div>
              <h3>得意なこと</h3>
              <p>イラストを描くこと</p>
            </div>
            <div className="card">
              <div className="icon">🎨</div>
              <h3>興味があること</h3>
              <p>様々なジャンルのクリエイティブ活動</p>
            </div>
          </div>
        </section>

        <section className="ai section hidden">
          <h2 className="section-title">AI & Me</h2>
          <div className="content-wrapper">
            <div className="text-block">
              <h3>自分にとってAIとは？</h3>
              <p className="highlight-text">「自分の右腕のような存在」</p>
            </div>
            <div className="text-block">
              <h3>今後どう向き合いたいか？</h3>
              <p>
                自分の体の一部として、そこにある事が当然のように向き合いたいです。
              </p>
            </div>
          </div>
        </section>

        <section className="goals section hidden">
          <h2 className="section-title">My Goals in this Class</h2>
          <ul className="goal-list">
            <li>
              <span className="check-icon">🚀</span>
              <p>思いついたアプリをすぐに作りたい</p>
            </li>
            <li>
              <span className="check-icon">🔍</span>
              <p>
                多言語のコンテンツを調べなければ纏められないような、ニッチで専門的なことを簡単に調べてみたい
              </p>
            </li>
          </ul>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 A.J. All Rights Reserved.</p>
      </footer>

      {/* ダイスアプリのポップアップ */}
      <div className="fixed bottom-8 right-8 z-50">
        <Dialog>
          <DialogTrigger asChild>
            <button className="bg-white hover:bg-gray-100 p-2 rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.15)] transition-transform hover:scale-110 flex items-center justify-center border-4 border-[#d4a017] w-16 h-16">
              <Image src="/dice-app-icon.png" alt="Dice App Icon" width={48} height={48} className="rounded-full object-cover" />
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] bg-[#f8f9fa] max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-4 pt-4">
              <div className="flex justify-center mb-2">
                <Image
                  src="/images/agay-logo.png"
                  alt="エージェイのダイス屋さん"
                  width={300}
                  height={60}
                  className="max-w-full h-auto drop-shadow-md"
                  priority
                />
              </div>
            </div>
            <DiceRoller />
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}
