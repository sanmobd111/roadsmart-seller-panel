"use client"

import { useState, useRef, useEffect } from "react"
import { X, Check, Search, ChevronsDownUp } from "lucide-react"
import Image from "next/image"

export default function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Select...",
  isClearable = true,
  isMulti = false,
  className = "",
  img='',
  icon=false
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const containerRef = useRef(null)
  const searchInputRef = useRef(null)

  // Filter options based on search term
  const filteredOptions = options.filter((option) => option.value.toLowerCase().includes(searchTerm.toLowerCase()))

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [isOpen])

  // Handle selecting an option
  const handleSelect = (option) => {
    if (isMulti) {
      // For multi-select, add or remove from array
      const isSelected = value.some((item) => item.value === option.value)
      if (isSelected) {
        onChange(value.filter((item) => item.value !== option.value))
      } else {
        onChange([...value, option])
      }
    } else {
      // For single select, replace value
      onChange(option)
      setIsOpen(false)
    }
    setSearchTerm("")
  }

  // Check if an option is selected
  const isSelected = (option) => {
    if (isMulti) {
      return value.some((item) => item.value === option.value)
    }
    return value && value.value === option.value
  }

  // Clear all selected values
  const handleClear = (e) => {
    e.stopPropagation()
    onChange(isMulti ? [] : null)
    setSearchTerm("")
  }

  // Remove a single value (for multi-select)
  const handleRemoveValue = (e, option) => {
    e.stopPropagation()
    onChange(value.filter((item) => item.value !== option.value))
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Selected value display */}
      <div
        className="flex min-h-10 cursor-pointer items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-1 flex-wrap gap-1">
           {img && <Image className='h-4 w-4 mr-1.5 text-primary' src={img} alt='icon'  />}
          {icon && <Check className='h-5 w-5.5 mr-1.5 text-primary border border-border rounded-[6px] p-0.5 aspect-square' />}
          {isMulti ? (
            value.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {value.map((item) => (
                  <div key={item.value} className="flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs">
                    {item.label || item.value}
                    <button
                      onClick={(e) => handleRemoveValue(e, item)}
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-gray-500">{placeholder}</span>
            )
          ) : value ? (
            <span className="font-bold">{value.label}</span>
          ) : (
            <span className="text-gray-500">{placeholder}</span>
          )}
        </div>
        <div className="flex items-center">
          {isClearable && value && (isMulti ? value.length > 0 : true) && (
            <button
              onClick={handleClear}
              className="mr-1 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
            >
              <X className="h-3 w-3" />
            </button>
          )}
          <ChevronsDownUp className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </div>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-md border border-border bg-background shadow-lg">
          {/* Search input */}
          <div className="relative border-b border-border">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border-0 py-2 pl-10 pr-3 text-sm focus:outline-none focus:ring-0"
              placeholder="Search..."
            />
          </div>

          {/* Options list */}
          <ul className="max-h-60 overflow-auto py-1">
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-2 text-sm text-gray-500">No options found</li>
            ) : (
              filteredOptions.map((option) => (
                <li
                  key={option.value}
                  onClick={() => handleSelect(option)}
                  className={`flex cursor-pointer items-center px-3 py-2 text-sm ${
                    isSelected(option) ? "bg-primary/5 text-primary" : "hover:bg-gray-100 dark:hover:bg-gray-900"
                  }`}
                >
                  {isMulti && (
                    <div
                      className={`mr-2 flex h-4 w-4 items-center justify-center rounded ${
                        isSelected(option) ? "bg-gold/50 text-white" : "border border-border"
                      }`}
                    >
                      {isSelected(option) && <Check className="h-3 w-3" />}
                    </div>
                  )}
                  <span>{option.label}</span>
                  {!isMulti && isSelected(option) && <Check className="ml-auto h-4 w-4 text-gold" />}
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
