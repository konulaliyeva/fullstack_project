export default function convertUTCDateToLocalDate(date: string, dateSymbol?: string): string {
    const originalDate = new Date(date);
    const offsetMinutes = originalDate.getTimezoneOffset();
    const newDate = new Date(originalDate.getTime() - (offsetMinutes * 60 * 1000));
    return formatDateAndTime(newDate, dateSymbol)
  }
  
  const formatDateAndTime = (timestamp: Date, dateSymbol?: string) => {
    const date = new Date(timestamp);
    const formattedDate = formatDate(date)
    const hours = date.getHours();
    const minutes = date.getMinutes();
    return `${formattedDate} ${dateSymbol || '|'} ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };
  
  export const convertUTCDateToLocalTime = (timestamp: string): string => {
    const [, timeStr] = timestamp.split(' ');
    const [hoursStr, minutesStr,] = timeStr.split(':');
    let hours = parseInt(hoursStr);
    const minutes = parseInt(minutesStr);
    hours = (hours + 4) % 24;
    const localTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    return `${localTime}`;
  };
  
  
  export const formatDate = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day.toString().padStart(2, '0')}.${month.toString().padStart(2, '0')}.${year}`;
  };
  
  export const convertDate = (dateString: string) => {
    const date = new Date(dateString);
  
    const formatter = new Intl.DateTimeFormat('en-us', {
      dateStyle: "full",
      // timeZone: "UTC"
    });
  
    const formattedDate = formatter.format(date);
    return formattedDate;
  }
  
  
  export const dateToUtc = (val:any ) => {
    const standardDate = val.toDate();
    const dateInUTC = new Date(standardDate.getTime() - (standardDate.getTimezoneOffset() * 60000));
    const utcDateString = dateInUTC.toISOString().split('T')[0];
    const utcDate = new Date(utcDateString + 'T00:00:00Z');
    return utcDate.toISOString()
  }
  
  
  
  
  
  
  // export const formatDate = (timestamp: Date, dateSymbol?: string): string => {
  //   console.log('timestamp', timestamp);
  //   const date = new Date(timestamp);
  //   const options: Intl.DateTimeFormatOptions = {
  //     day: '2-digit',
  //     month: '2-digit',
  //     year: 'numeric',
  //     hour: '2-digit',
  //     minute: '2-digit',
  //     hour12: false,
  //     timeZoneName: 'short'
  //   };
  //   const datePart = new Intl.DateTimeFormat('en-US', options).format(date);
  //   const [day, month, year] = datePart.split('/');
  //   return `${day}.${month}.${year.trim()}`.replace(',', ` ${dateSymbol || '|'}`);
  // };
  
  export const formatDateSpace = (dateString:any) => {
    // Split the date string by the hyphen
    const [year, month, day] = dateString.split("-");
    // Return the formatted date
    return `${day}.${month}.${year}`;
  }
  