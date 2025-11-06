"use client"
import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox2 } from "./checkbox2"


const TableRowComponent= ({
  row,
  columns,
  level,
  isExpanded,
  onToggle,
  onRowSelect,
  onInputChange,
  selectedRows,
}) => {
  const hasChildren = row.children && row.children.length > 0
  const paddingLeft = level * 20

  return (
    <>
      <TableRow className='border-border/50 border-b hover:bg-gray-50/50'>
        {columns.map((column, index) => (
          <TableCell key={column.key} className={`py-3 px-2 ${column.className || ""}`}>
            {index === 0 && (
              <div className="flex items-center" style={{ paddingLeft: `${paddingLeft}px` }}>
                {row.hasCheckbox && (
                  <Checkbox
                    checked={selectedRows.has(row.id)}
                    onCheckedChange={(checked) => onRowSelect?.(row.id, checked)}
                    className="mr-3 !h-5 !w-5 !aspect-square"
                  />
                )}

                {hasChildren && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 mr-2 hover:bg-gray-100"
                    onClick={() => onToggle(row.id)}
                  >
                    {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                  </Button>
                )}

                <span className="font-medium text-gray-900 text-sm flex flex-col">
                  {row[column.key]}
                  {row.variantCount && !isExpanded && (
                    <span className="ml-2 text-xs text-gray-500 font-normal">{row.variantCount} Variants</span>
                  )}
                </span>
              </div>
            )}

            {index > 0 && (
              <>
                {column.type === "input" ? (
                  <Input
                    value={row[column.key] || ""}
                    onChange={(e) => onInputChange?.(row.id, column.key, e.target.value)}
                    className="border border-input"
                    placeholder="ZMW 0"
                  />
                ) : column.type === "checkbox" ? (
                  <Checkbox
                    checked={selectedRows.has(`${row.id}-${column.key}`)}
                    onCheckedChange={(checked) => onRowSelect?.(`${row.id}-${column.key}`, checked)}
                    className="h-4 w-4"
                  />
                ) : (
                  <span className="text-sm text-gray-900">{row[column.key]}</span>
                )}
              </>
            )}
          </TableCell>
        ))}
      </TableRow>

      {hasChildren &&
        isExpanded &&
        row.children?.map((child) => (
          <NestedTableRow
            key={child.id}
            row={child}
            columns={columns}
            level={level + 1}
            onRowSelect={onRowSelect}
            onInputChange={onInputChange}
            selectedRows={selectedRows}
          />
        ))}
    </>
  )
}


const NestedTableRow = ({
  row,
  columns,
  level,
  onRowSelect,
  onInputChange,
  selectedRows,
}) => {
  const [expandedRows, setExpandedRows] = useState(new Set())

  const handleToggle = (rowId) => {
    const newExpanded = new Set(expandedRows)
    if (newExpanded.has(rowId)) {
      newExpanded.delete(rowId)
    } else {
      newExpanded.add(rowId)
    }
    setExpandedRows(newExpanded)
  }

  return (
    <TableRowComponent
      row={row}
      columns={columns}
      level={level}
      isExpanded={expandedRows.has(row.id)}
      onToggle={handleToggle}
      onRowSelect={onRowSelect}
      onInputChange={onInputChange}
      selectedRows={selectedRows}
    />
  )
}

export const CollapsibleTable= ({
  data,
  onRowSelect,
  onInputChange,
}) => {
  const [expandedRows, setExpandedRows] = useState(new Set(["under-800kg"]))
  const [selectedRows, setSelectedRows] =useState(new Set())

  const handleToggle = (rowId) => {
    const newExpanded = new Set(expandedRows)
    if (newExpanded.has(rowId)) {
      newExpanded.delete(rowId)
    } else {
      newExpanded.add(rowId)
    }
    setExpandedRows(newExpanded)
  }

  const handleRowSelect = (rowId, selected) => {
    const newSelected = new Set(selectedRows)
    if (selected) {
      newSelected.add(rowId)
    } else {
      newSelected.delete(rowId)
    }
    setSelectedRows(newSelected)
    onRowSelect?.(rowId, selected)
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">

      </div>

      <div className="rounded-b-lg overflow-hidden">
        <Table className='!border-0'>
          <TableHeader>
            <TableRow className="bg-primary/5 hover:bg-primary/10 mb-1 !border-0 rounded-xl overflow-hidden">
            
              {data.columns.map((column,idx) => (
                <TableHead
                  key={column.key}
                  className={`py-2 px-2 text-sm font-medium text-paragraph ${column.className || ""} ${idx=== 0 ? "!rounded-l-xl" : ""}  ${idx===data?.columns?.length - 1 ? "!rounded-r-xl" : ""}`}
                >
                  
                  {
                    idx === 0 && (
                      <Checkbox
                        checked={data.rows.every((row) => selectedRows.has(row.id))}
                        onCheckedChange={(checked) => {
                          const newSelected = new Set(selectedRows)
                          if (checked) {
                            data.rows.forEach((row) => newSelected.add(row.id))
                          } else {
                            data.rows.forEach((row) => newSelected.delete(row.id))
                          }
                          setSelectedRows(newSelected)
                          onRowSelect?.(null, checked)
                        }}
                        className="mr-3 h-5 w-5"
                      />
                    )
                  }
                {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.rows.map((row) => (
              <TableRowComponent
                key={row.id}
                row={row}
                columns={data.columns}
                level={0}
                isExpanded={expandedRows.has(row.id)}
                onToggle={handleToggle}
                onRowSelect={handleRowSelect}
                onInputChange={onInputChange}
                selectedRows={selectedRows}
              />
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
