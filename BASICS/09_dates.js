let myDate = new Date(); // Creating a new Date object representing the current date and time
console.log(myDate.toDateString()); // Output: Current date in a human-readable format (e.g., "Mon Jan 01 2024")
console.log(myDate.toTimeString()); // Output: Current time in a human-readable format (e.g., "12:00:00 GMT+0000 (Coordinated Universal Time)")
console.log(myDate.toLocaleString()); // Output: Current date and time in a locale-specific format (e.g., "1/1/2024, 12:00:00 PM" in the US locale)
console.log(myDate.toISOString()); // Output: Current date and time in ISO 8601 format (e.g., "2024-01-01T12:00:00.000Z")
console.log(myDate.toString()); // Output: Current date and time in a default string format (e.g., "Mon Jan 01 2024 12:00:00 GMT+0000 (Coordinated Universal Time)")
console.log("Current Date and Time:", myDate); // Output: Current date and time in the default format
console.log("Year:", myDate.getFullYear()); // Output: Current year (e.g., 2024)
console.log("Month:", myDate.getMonth() + 1); // Output: Current month (0-11, so we add 1 to get 1-12)
console.log("Date:", myDate.getDate()); // Output: Current date of the month (1-31)
console.log("Hours:", myDate.getHours()); // Output: Current hour (0-23)
console.log("Minutes:", myDate.getMinutes()); // Output: Current minutes (0-59)
console.log("Seconds:", myDate.getSeconds()); // Output: Current seconds (0-59)
console.log("Milliseconds:", myDate.getMilliseconds()); // Output: Current milliseconds (0-999)
console.log("Day of the Week:", myDate.getDay()); // Output: Current day of the week (0-6, where 0 is Sunday)   
let specificDate = new Date("2024-01-01"); // Creating a Date object for January 1, 2024
console.log("Specific Date:", specificDate); // Output: Specific date in the default format
console.log("Year of Specific Date:", specificDate.getFullYear()); // Output: 2024
console.log("Month of Specific Date:", specificDate.getMonth() + 1); // Output: 1 (January)
console.log("Date of Specific Date:", specificDate.getDate()); // Output: 1     
let timestamp = Date.now(); // Getting the current timestamp in milliseconds since January 1, 1970
console.log("Current Timestamp:", timestamp); // Output: Current timestamp in milliseconds

let dateFromTimestamp = new Date(timestamp); // Creating a Date object from the current timestamp
console.log("Date from Timestamp:", dateFromTimestamp); // Output: Date object representing the current date and time   
let date1 = new Date("2024-01-01"); // January 1, 2024
let date2 = new Date("2024-12-31"); // December 31, 2024
console.log("Is date1 before date2?", date1 < date2); // Output: true (date1 is before date2)
console.log("Is date1 after date2?", date1 > date2); // Output: false (date1 is not after date2)
console.log("Difference in days between date1 and date2:", Math.floor((date2 - date1) / (1000 * 60 * 60 * 24))); // Output: Number of days between the two dates
let mtCreatedDate = new Date(2023, 0, 1 , 5 , 3); // Creating a Date object for January 1, 2023 at 5:03 AM (months are 0-indexed, so 0 is January)
console.log("Created Date:", mtCreatedDate); // Output: Created date in the default format
console.log("Year of Created Date:", mtCreatedDate.getFullYear()); // Output: 2023
console.log("Month of Created Date:", mtCreatedDate.getMonth() + 1); // Output: 1 (January)
console.log("Date of Created Date:", mtCreatedDate.getDate()); // Output: 1
console.log("Hours of Created Date:", mtCreatedDate.getHours()); // Output: 5
console.log("Minutes of Created Date:", mtCreatedDate.getMinutes()); // Output: 3
console.log("Seconds of Created Date:", mtCreatedDate.getSeconds()); // Output: 0 (default value for seconds)
console.log("Milliseconds of Created Date:", mtCreatedDate.getMilliseconds()); // Output: 0 (default value for milliseconds)
console.log(mtCreatedDate.getTime()); // Output: Timestamp in milliseconds since January 1, 1970
console.log(Math.floor(Date.now()/1000)); // Output: Current timestamp in seconds since January 1, 1970
let newDate = new Date(); // Creating a new Date object representing the current date and time
newDate.toLocaleString('default',{
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'   
}); // Output: Current date and time in a custom locale-specific format (e.g., "January 1, 2024, 12:00:00 PM")