'use client'

import React, { useState, useRef, useCallback } from 'react'
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Upload, Trash2, RotateCcw, FileText } from 'lucide-react'
import Image from 'next/image';
import fileUploadImage from '@/assets/images/file-upload.png'

export default function FileUploadComponent({onClose}) {
  const [files, setFiles] = useState([])
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  const simulateUpload = (fileId) => {
    const interval = setInterval(() => {
      setFiles(prev =>
        prev.map(f => {
          if (f.id === fileId && f.status === 'uploading') {
            const increment = Math.floor(Math.random() * 15) + 5 // random between 5–19
            const newProgress = Math.min(f.progress + increment, 100)
            const isComplete = newProgress >= 100

            if (isComplete) {
              clearInterval(interval)
              return {
                ...f,
                progress: 100,
                status: 'completed',
                timeLeft: undefined,
              }
            }

            const timeLeft = Math.ceil((100 - newProgress) / ((increment + 1) || 1)) // estimate
            return {
              ...f,
              progress: newProgress,
              timeLeft: `${timeLeft}sec left`,
            }
          }
          return f
        })
      )
    }, 500)
  }


  const handleFileSelect = useCallback((selectedFiles) => {
    if (!selectedFiles) return

    Array.from(selectedFiles).forEach(file => {
      const fileUpload = {
        id: Math.random().toString(36).substr(2, 9),
        file,
        progress: 0,
        status: 'uploading'
      }

      setFiles(prev => [...prev, fileUpload])
      simulateUpload(fileUpload.id)
    })
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
    handleFileSelect(e.dataTransfer.files)
  }, [handleFileSelect])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileInputChange = (e) => {
    handleFileSelect(e.target.files)
    e.target.value = ''
  }

  const handleRetry = (fileId) => {
    setFiles(prev => prev.map(f =>
      f.id === fileId
        ? { ...f, progress: 0, status: 'uploading', timeLeft: undefined }
        : f
    ))
    simulateUpload(fileId)
  }

  const handleDelete = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId))
  }

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop()?.toLowerCase()
    return <FileText className="w-4 h-4 text-primary" />
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-background">
      {files.length === 0 ? (
        <div className="text-center mb-8">
          <div className="mb-6">
            <Image
              src={fileUploadImage}
              alt="No files illustration"
              width={200}
              height={200}
              className="mx-auto"
            />
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-2">No files yet</h2>
          <p className="text-gray-600 text-sm mb-8">
            Upload files to make a selection. You'll also be able to reuse<br />
            the files in other areas of Shopify.
          </p>
        </div>
      ) : null}

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center mb-6 transition-colors cursor-pointer ${isDragOver
          ? 'border-red-400 bg-primary/10'
          : 'border-red-300 bg-primary/7'
          }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleBrowseClick}
      >
        <Upload className="w-8 h-8 text-primary mx-auto mb-4" />
        <p className="text-gray-700 mb-2">
          Drag and drop or{' '}
          <button
            className="text-primary hover:text-red-700 underline font-medium"
          >
            browse
          </button>
          {' '}to choose file
        </p>
        <button className="text-primary text-sm">
          Add from URL
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileInputChange}
      />

      {files.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Uploads</h3>
          <div className="space-y-4">
            {files.map((fileUpload) => (
              <div key={fileUpload.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {getFileIcon(fileUpload.file.name)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-gray-900 truncate">
                      {fileUpload.file.name.replace(/\.[^/.]+$/, "")}
                    </h4>
                    <div className="flex items-center gap-2">
                      {fileUpload.status === 'failed' && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRetry(fileUpload.id)}
                          className="h-6 w-6 p-0 text-primary hover:text-red-700"
                        >
                          <RotateCcw className="w-3 h-3" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(fileUpload.id)}
                        className="h-6 w-6 p-0 text-primary hover:text-red-700"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <span>{formatFileSize(fileUpload.file.size)}</span>
                    {fileUpload.status === 'uploading' && fileUpload.timeLeft && (
                      <>
                        <span>•</span>
                        <span>{Math.round(fileUpload.progress)}%</span>
                        <span>•</span>
                        <span>{fileUpload.timeLeft}</span>
                      </>
                    )}
                  </div>

                  {fileUpload.status === 'uploading' && (
                    <>
                      <Progress value={fileUpload.progress} className="h-2 mb-1" />
                      <div className="text-xs text-gray-600">
                        {Math.round(fileUpload.progress)}% done
                      </div>
                    </>
                  )}

                  {fileUpload.status === 'failed' && (
                    <div className="text-xs text-primary font-medium">
                      Upload failed
                    </div>
                  )}

                  {fileUpload.status === 'completed' && (
                    <>
                      <Progress value={100} className="h-2 mb-1" />
                      <div className="text-xs text-green-600 font-medium">
                        Completed
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 justify-end">
        <Button variant="outline" className="px-6" onClick={onClose}>
          Cancel
        </Button>
        <Button className="px-6" onClick={onClose}>
          {files.length > 0 ? 'Upload' : 'Save'}
        </Button>
      </div>
    </div>
  )
}
