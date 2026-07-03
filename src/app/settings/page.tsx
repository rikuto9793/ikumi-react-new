"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bell,
  Mail,
  FileText,
  LogOut,
  ChevronRight,
  Palette,
} from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";

export default function SettingsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 dark:from-gray-950 dark:to-gray-900">
      {/* ヘッダー */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10 dark:bg-gray-900/90 dark:border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors dark:hover:bg-gray-800"
            aria-label="戻る"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700 dark:text-gray-200" />
          </button>
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-100">設定</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="px-4 py-6 pb-24 max-w-md mx-auto space-y-8">
        {/* 表示 */}
        <section>
          <h2 className="text-xs font-semibold text-gray-500 mb-2 px-1 dark:text-gray-400">
            表示
          </h2>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden dark:bg-gray-900/70">
            <div className="flex items-center justify-between gap-4 px-4 py-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full flex items-center justify-center dark:from-pink-900/40 dark:to-purple-900/40">
                  <Palette className="w-5 h-5 text-pink-500 dark:text-pink-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-sm dark:text-gray-100">
                    ダークモード
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    ライトモードとダークモードを切り替えます
                  </p>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </section>

        {/* 通知 */}
        <section>
          <h2 className="text-xs font-semibold text-gray-500 mb-2 px-1 dark:text-gray-400">
            通知
          </h2>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden dark:bg-gray-900/70">
            <Link
              href="/settings/notifications"
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors dark:hover:bg-gray-800"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center dark:from-purple-900/40 dark:to-pink-900/40">
                  <Bell className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                </div>
                <span className="font-medium text-gray-800 text-sm dark:text-gray-100">
                  通知設定
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 dark:text-gray-500" />
            </Link>
          </div>
        </section>

        {/* サポート */}
        <section>
          <h2 className="text-xs font-semibold text-gray-500 mb-2 px-1 dark:text-gray-400">
            サポート
          </h2>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden divide-y divide-gray-100 dark:bg-gray-900/70 dark:divide-gray-800">
            <Link
              href="/support/contact"
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors dark:hover:bg-gray-800"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full flex items-center justify-center dark:from-pink-900/40 dark:to-purple-900/40">
                  <Mail className="w-5 h-5 text-pink-500 dark:text-pink-400" />
                </div>
                <span className="font-medium text-gray-800 text-sm dark:text-gray-100">
                  お問い合わせ
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 dark:text-gray-500" />
            </Link>

            <Link
              href="/legal/terms"
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors dark:hover:bg-gray-800"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center dark:from-purple-900/40 dark:to-pink-900/40">
                  <FileText className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                </div>
                <span className="font-medium text-gray-800 text-sm dark:text-gray-100">
                  利用規約・プライバシーポリシー
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 dark:text-gray-500" />
            </Link>
          </div>
        </section>

        {/* アカウント */}
        <section>
          <h2 className="text-xs font-semibold text-gray-500 mb-2 px-1 dark:text-gray-400">
            アカウント
          </h2>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden dark:bg-gray-900/70">
            {/* TODO: 実際のログアウト処理と接続する */}
            <button
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-red-50 transition-colors dark:hover:bg-red-900/20"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center dark:bg-red-900/30">
                  <LogOut className="w-5 h-5 text-red-500 dark:text-red-400" />
                </div>
                <span className="font-medium text-red-600 text-sm dark:text-red-400">
                  ログアウト
                </span>
              </div>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}