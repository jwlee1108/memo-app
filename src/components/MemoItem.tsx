'use client'

import { Memo } from '@/types/memo'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'

interface MemoItemProps {
  memo: Memo
  onEdit: (memo: Memo) => void
  onDelete: (id: string) => void
  onViewMemo: (memo: Memo) => void // 새롭게 추가
}

export default function MemoItem({
  memo,
  onEdit,
  onDelete,
  onViewMemo, // 새롭게 추가
}: MemoItemProps) {
  return (
    <div
      key={memo.id}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 ease-in-out flex flex-col h-full cursor-pointer"
      onClick={() => onViewMemo(memo)} // 클릭 이벤트 추가
    >
      <div className="p-5 flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {memo.title}
        </h3>
        <div className="prose markdown-content text-gray-700 text-sm mb-3 max-h-24 overflow-hidden">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
            {memo.content}
          </ReactMarkdown>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {memo.tags.map(tag => (
            <span
              key={tag}
              className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>
            {new Date(memo.createdAt).toLocaleDateString()}{" "}
            {new Date(memo.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          {memo.updatedAt && memo.createdAt !== memo.updatedAt && (
            <span className="ml-2">(수정됨)</span>
          )}
        </div>
      </div>
      <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end space-x-2">
        <button
          onClick={e => {
            e.stopPropagation() // 이벤트 버블링 방지
            onEdit(memo)
          }}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          편집
        </button>
        <button
          onClick={e => {
            e.stopPropagation() // 이벤트 버블링 방지
            if (window.confirm('이 메모를 삭제하시겠습니까?')) {
              onDelete(memo.id)
            }
          }}
          className="text-red-600 hover:text-red-800 text-sm font-medium"
        >
          삭제
        </button>
      </div>
    </div>
  )
}
