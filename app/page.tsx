import KMFMForm from "@/components/kmfm-form"
import { ThemeProvider } from "@/components/theme-provider"

export default function Home() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="kmfm-theme">
      <main className="min-h-screen overflow-hidden bg-gradient-to-br from-lavender-900 via-coral-900 to-mint-900 relative">
        {/* Abstract geometric shapes */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-sky/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute top-1/3 right-0 w-80 h-80 bg-coral/20 rounded-full blur-3xl translate-x-1/2"></div>
          <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-mint/20 rounded-full blur-3xl -translate-y-1/4"></div>
          <div className="absolute top-2/3 right-1/4 w-64 h-64 bg-lavender/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/2 w-48 h-48 bg-peach/20 rounded-full blur-3xl"></div>
        </div>

        {/* Diagonal lines pattern */}
        <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNmMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNnptMTIgMTJjMy4zMTQgMCA2LTIuNjg2IDYtNnMtMi42ODYtNi02LTZjLTMuMzE0IDAtNiAyLjY4Ni02IDZzMi42ODYgNiA2IDZ6TTEyIDQyYzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02Yy0zLjMxNCAwLTYgMi42ODYtNiA2czIuNjg2IDYgNiA2em0xMiAxMmMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNmMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNnoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48L2c+PC9zdmc+')] opacity-20 pointer-events-none"></div>

        {/* Noise texture */}
        <div className="noise-overlay fixed inset-0 opacity-10 pointer-events-none"></div>

        <KMFMForm />
      </main>
    </ThemeProvider>
  )
}
