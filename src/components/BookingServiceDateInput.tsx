"use client";
import { DateInput } from "@mantine/dates";
import React, { useState } from "react";
import { BusinessHour } from "../../prisma/generated/client";
import { dayOfWeekOf } from "@/lib/timezone";

function BookingServiceDateInput({
  minDate,
  initialDate,
  businessHours,
}: {
  /** Selected date from the URL (?date=), passed from the server. */
  initialDate: string | null;
  /** Earliest bookable calendar date ("YYYY-MM-DD") in the team's timezone. */
  minDate: string;
  businessHours: BusinessHour[];
}) {
  // Reading window.location here would crash the server render (HTTP 500).
  const [selectedDate, setSelectedDate] = useState<string | null>(initialDate);

  const handleDateChange = (date: string | null) => {
    setSelectedDate(date);
    
    // Get current URL and its search params
    const url = new URL(window.location.href);
    const searchParams = new URLSearchParams(url.search);
    
    // Update or remove the date parameter
    if (date) {
      searchParams.set('date', date);
    } else {
      searchParams.delete('date');
    }
    
    // Update URL while preserving all other search params
    window.history.replaceState({}, '', `${url.pathname}?${searchParams.toString()}`);
    
    // Dispatch custom event to notify other components of URL change
    window.dispatchEvent(new CustomEvent('urlUpdated'));
  };

  return (
    <DateInput
      label="Date"
      placeholder="Select a date"
      minDate={minDate}
      value={selectedDate}
      highlightToday
      onChange={handleDateChange}
      excludeDate={(date) => {
        // Calendar dates are compared as plain "YYYY-MM-DD" values, so the
        // visitor's own timezone never shifts the day of the week.
        const dayOfWeek = dayOfWeekOf(date);
        return !businessHours.some((hour) => hour.dayOfWeek === dayOfWeek);
      }}
      weekendDays={[]}
      valueFormat="dddd MMM D, YYYY"
    />
  );
}

export default BookingServiceDateInput;
