import React, { useState } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  eachDayOfInterval,
  isToday
} from 'date-fns';
import { tr } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, -1)); // Wait, subMonths takes positive number to subtract
  const prevMonthCorrect = () => setCurrentMonth(subMonths(currentMonth, 1));

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between px-2 pb-4">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 first-letter:uppercase">
            {format(currentMonth, 'MMMM yyyy', { locale: tr })}
          </h2>
          <p className="text-sm text-zinc-500 font-medium">
            Bugün: {format(new Date(), 'd MMMM yyyy', { locale: tr })}
          </p>
        </div>
        <div className="flex gap-1">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={prevMonthCorrect}
            className="h-9 w-9 rounded-full border-zinc-200 hover:bg-zinc-100 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={nextMonth}
            className="h-9 w-9 rounded-full border-zinc-200 hover:bg-zinc-100 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
    return (
      <div className="grid grid-cols-7 mb-2">
        {days.map((day) => (
          <div key={day} className="text-center text-xs font-bold uppercase tracking-widest text-zinc-400 py-2">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const calendarDays = eachDayOfInterval({
      start: startDate,
      end: endDate,
    });

    return (
      <div className="grid grid-cols-7 gap-px bg-zinc-100 rounded-xl overflow-hidden border border-zinc-100">
        {calendarDays.map((day, idx) => {
          const isSelected = isSameDay(day, selectedDate);
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isTodayDay = isToday(day);

          return (
            <motion.div
              key={day.toString()}
              whileHover={{ scale: 0.98 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedDate(day)}
              className={cn(
                "relative h-24 sm:h-32 bg-white p-2 cursor-pointer transition-colors group",
                !isCurrentMonth && "bg-zinc-50/50 text-zinc-300",
                isSelected && "bg-zinc-50"
              )}
            >
              <div className="flex justify-between items-start">
                <span className={cn(
                  "text-sm font-semibold w-7 h-7 flex items-center justify-center rounded-full transition-all",
                  isTodayDay && !isSelected && "bg-zinc-900 text-white",
                  isSelected && "bg-blue-600 text-white shadow-lg shadow-blue-200",
                  !isTodayDay && !isSelected && isCurrentMonth && "text-zinc-700 group-hover:bg-zinc-100"
                )}>
                  {format(day, 'd')}
                </span>
              </div>
              
              {/* Event indicators placeholder */}
              <div className="mt-2 space-y-1">
                {isTodayDay && (
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mx-auto mt-1" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8">
      <Card className="border-none shadow-2xl shadow-zinc-200/50 bg-white/80 backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-zinc-100 bg-zinc-50/30">
          {renderHeader()}
        </CardHeader>
        <CardContent className="p-0">
          <div className="p-4 sm:p-6">
            {renderDays()}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMonth.toString()}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderCells()}
              </motion.div>
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
      
      {/* Selected Date Detail */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 p-6 bg-zinc-900 rounded-2xl text-white shadow-xl"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/10 rounded-xl">
            <CalendarIcon className="h-6 w-6 text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">
              {format(selectedDate, 'd MMMM yyyy', { locale: tr })}
            </h3>
            <p className="text-zinc-400 text-sm">
              {format(selectedDate, 'EEEE', { locale: tr })}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
