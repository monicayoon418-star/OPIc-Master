export default function AdminLoading() {
  return (
    <div className="flex items-center gap-3 text-toss-gray500">
      <div className="w-5 h-5 border-2 border-toss-gray200 border-t-toss-blue rounded-full animate-spin" />
      <span className="text-sm">불러오는 중...</span>
    </div>
  )
}
