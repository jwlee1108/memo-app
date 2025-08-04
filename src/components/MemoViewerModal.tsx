
import { Memo } from '@/types/memo'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'

interface MemoViewerModalProps {
  isOpen: boolean
  onClose: () => void
  memo: Memo | null
  onEdit: (memo: Memo) => void
  onDelete: (id: string) => void
}

export default function MemoViewerModal({
  isOpen,
  onClose,
  memo,
  onEdit,
  onDelete,
}: MemoViewerModalProps) {
  if (!isOpen || !memo) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              {memo.title}
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="prose max-w-none mb-6">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
              {memo.content}
            </ReactMarkdown>
          </div>
          <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-4 mt-4">
            <span>
              작성일: {new Date(memo.createdAt).toLocaleDateString()}{" "}
              {new Date(memo.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            {memo.updatedAt && memo.createdAt !== memo.updatedAt && (
              <span className="ml-2">
                수정일: {new Date(memo.updatedAt).toLocaleDateString()}{" "}
                {new Date(memo.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
          </div>
          {memo.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {memo.tags.map(tag => (
                <span
                  key={tag}
                  className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
          <div className="flex justify-end space-x-2 mt-4">
            <button
              onClick={() => onEdit(memo)}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              편집
            </button>
            <button
              onClick={() => {
                if (window.confirm('이 메모를 삭제하시겠습니까?')) {
                  onDelete(memo.id)
                  onClose()
                }
              }}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
            >
              삭제
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}