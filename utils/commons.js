import {expect} from "@playwright/test"

//take in the {} from json.
//pass arguments to replace {}.


// Yes — that’s now syntactically correct and will 
// return the replaced string instead of undefined

// Just one subtle improvement:
// Your args[index].toString() || "" can still throw an error 
// if args[index] is null or undefined,
// because calling .toString() on undefined or null will crash.

// import { expect } from "@playwright/test";

// // Take in the {} from JSON.
// // Pass arguments to replace {}.
// export const stringFormat = (str, ...args) => {
//     return str.replace(/{(\d+)}/g, (match, index) => {
//         return args[index] != null ? String(args[index]) : "";
//     });
// };

// This way:

// If the placeholder’s argument is missing, it becomes an empty string.

// No TypeError from .toString() on undefined.



export const stringFormat=(str, ...args)=>{
   return str.replace(/{(\d+)}/g, (match, index)=> {
    return args[index].toString() || "" //if we dont write this we get undefined during run time for
    //the values.
   })
}


//extra function with return everywhere.
export const stringFormat1=(str, ...args)=>{
   return str.replace(/{(\d+)}/g, (match, index)=> {
    return args[index].toString() || ""
   })
}


//this is also right
export const stringFormat2 = (str, ...args) =>
  str.replace(/{(\d+)}/g, (match, index) => args[index]?.toString() || "");


//this is also right
export const stringFormat3 = (str, ...args) =>
  str.replace(/{(\d+)}/g, (match, index) => {
    return args[index]?.toString() || "";
  });

