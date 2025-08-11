//post request with static request body

const{test, expect} = require('@playwright/test')
//use request fixture to work with apis

//import the test data
var dynamicpostrequest=require("../testdata/postdatadynamic.json")

//import the utility function
// var stringFormat=require("../utils/commons.js") // TypeError: stringFormat is not a function
//run time error.

// var stringFormat=require("../utils/commons")  //TypeError: stringFormat is not a function
//run time error.

// import {stringFormat} from "../utils/commons.js"

// var stringFormat=require("../utils/commons.js") // TypeError: stringFormat is not a function
//run time error.

//give with full extension and it works.
import {stringFormat} from "../utils/commons.js"

test('post with dynamic run time data', async({request}) => {

    //first generate the data using function.
    //this will generate string.
    var updatedrequestbody=stringFormat(JSON.stringify(dynamicpostrequest),
"karan", "john", "2025-08-10", "2025-08-15", "wrestling")

console.log("Updated request body:", updatedrequestbody);

    const postapiresponse=await request.post("/booking",{

        //convert the string to json format.
        //use json.parse and pass the string.
        data:JSON.parse(updatedrequestbody) //SyntaxError: Unexpected token u in JSON at position 0
        //run time error. because the string format is not returning anything.
//         In JavaScript, String.prototype.replace() returns the new 
// string but doesn’t change str in place,
// so without returning it, your function always returns undefined.
//var updatedrequestbody = stringFormat(...);
//var updatedrequestbody = undefined;
//JSON.parse(undefined)
//SyntaxError: Unexpected token u in JSON at position 0
//because "undefined" starts with "u". 
    });

    //get the response in json format
    const respinjson=await postapiresponse.json()
    console.log(respinjson)

    //validate status code and message
    //status message like created ok etc.
    expect(postapiresponse.ok()).toBeTruthy()
    expect(postapiresponse.status()).toBe(200)

    //validate the response fields
    expect(respinjson.booking).toHaveProperty("firstname", "karan" )
    expect(respinjson.booking).toHaveProperty("lastname", "john" )
    expect(respinjson.booking).toHaveProperty("additionalneeds", "wrestling" )

    //validate the response in nested json
    expect(respinjson.booking.bookingdates).toHaveProperty("checkin", "2025-08-10" )
    expect(respinjson.booking.bookingdates).toHaveProperty("checkout", "2025-08-15" )
    
});

