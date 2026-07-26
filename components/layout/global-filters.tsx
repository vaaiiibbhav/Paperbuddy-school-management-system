'use client'

import { useState } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { Button } from '@/components/ui/button'
import { CalendarIcon } from 'lucide-react'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { useFilterStore, classesForSchool } from '@/lib/store/use-filter-store'
import { formatDateRangeLabel } from '@/lib/format'
import type { DateRange } from 'react-day-picker'

export function GlobalFilters() {
  const schools = useReferenceDataStore((state) => state.schools)
  const classes = useReferenceDataStore((state) => state.classes)
  const schoolId = useFilterStore((state) => state.schoolId)
  const classId = useFilterStore((state) => state.classId)
  const dateRange = useFilterStore((state) => state.dateRange)
  const setSchool = useFilterStore((state) => state.setSchool)
  const setClass = useFilterStore((state) => state.setClass)
  const setDateRange = useFilterStore((state) => state.setDateRange)

  const [calendarValue, setCalendarValue] = useState<DateRange | undefined>(undefined)
  const availableClasses = classesForSchool(classes, schoolId)

  function handleCalendarSelect(range: DateRange | undefined) {
    setCalendarValue(range)
    setDateRange({
      from: range?.from ? range.from.toISOString() : null,
      to: range?.to ? range.to.toISOString() : null,
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select value={schoolId} onValueChange={setSchool}>
        <SelectTrigger className="w-[180px] border-zinc-800 bg-zinc-800/50 text-zinc-200">
          <SelectValue placeholder="School" />
        </SelectTrigger>
        <SelectContent>
          {schools.map((school) => (
            <SelectItem key={school.id} value={school.id}>
              {school.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={classId ?? 'all'} onValueChange={(value) => setClass(value === 'all' ? null : value)}>
        <SelectTrigger className="w-[150px] border-zinc-800 bg-zinc-800/50 text-zinc-200">
          <SelectValue placeholder="Class" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All classes</SelectItem>
          {availableClasses.map((schoolClass) => (
            <SelectItem key={schoolClass.id} value={schoolClass.id}>
              {schoolClass.name} - {schoolClass.section}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-[220px] justify-start border-zinc-800 bg-zinc-800/50 text-zinc-200 hover:bg-zinc-800">
            <CalendarIcon className="mr-2 h-4 w-4" />
            {formatDateRangeLabel(dateRange.from, dateRange.to)}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto border-zinc-800 bg-[#18181b] p-0" align="start">
          <Calendar mode="range" selected={calendarValue} onSelect={handleCalendarSelect} numberOfMonths={2} />
        </PopoverContent>
      </Popover>
    </div>
  )
}
