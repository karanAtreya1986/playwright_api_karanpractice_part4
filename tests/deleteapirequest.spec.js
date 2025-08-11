//first create data using post, then use get to get the same data.

const{test, expect} = require('@playwright/test')
//use request fixture to work with apis

var dynamicrequestbody=require("../testdata/postdatadynamic.json")

import {stringFormat} from "../utils/commons.js"

const tokenrequestbody=require("../testdata/tokengeneratordata.json")

const putrequestbody=require("../testdata/putapijsondata.json")

const patchrequestbody=require("../testdata/patchapidata.json")

test('first post request to create data', async({request}) => {

    //first generate the data using function.
    //this will generate string.
    var updatedrequestbody=stringFormat(JSON.stringify(dynamicrequestbody),
"karan", "john", "2025-08-10", "2025-08-15", "wrestling")

console.log("Updated request body:", updatedrequestbody);

    const postapiresponse=await request.post("/booking",{

        //data for body
        data:JSON.parse(updatedrequestbody)
    })

    //get the response in json format
    const respinjson=await postapiresponse.json()
    console.log(respinjson)

    //get the booking id to use in get call
    const bookingid=respinjson.bookingid;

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

    console.log("==========post over=============")

    console.log("==========get start============")

    //get api call with query params.  
   const getapiresponse= await request.get(`/booking/`,{
    params:{
        "firstname" : "karan",
        "lastname": "john"
    }
   })

   //convert to json
   console.log(await getapiresponse.json())

   //validate status code and message
   await expect(getapiresponse.ok()).toBeTruthy();
   await expect(getapiresponse.status()).toBe(200)

   //generate token api
   const tokenResponse=await request.post("/auth",{
    data:tokenrequestbody
   })

   //convert to json.
   const tokenapiresponsebody=await tokenResponse.json()
   const tokennumber=tokenapiresponsebody.token;
   console.log("token number is " + tokennumber)

   //put call where the token is to be used.
   console.log("============put api ==============")
   const putResponse=await request.put("/booking/"+bookingid,{
    headers:{
        "Content-Type":"application/json",
        "Cookie":`token=${tokennumber}`
    },
    data:putrequestbody
   })

   //convert to json
   const putresponsebody=await putResponse.json()
   console.log(putresponsebody)

   //validate status code
   await expect(putResponse.status()).toBe(200)

   //patch api request
   console.log("============patch api ==============")

   const patchresponse=await request.patch("/booking/"+bookingid,{
    headers:{
        "Content-Type":"application/json",
        "Cookie":`token=${tokennumber}`
    },
    data:patchrequestbody
   })

   //convert response to json
   const patchresponsebody=await patchresponse.json();
   console.log(patchresponsebody)

   //validate status code
    await expect(patchresponse.status()).toBe(200)


    //delete api request
   console.log("============delete api ==============")

   const deletepairesponse=await request.delete("/booking"+bookingid,{
    headers:{
        "Content-Type": "application/json",
        "Cookie":`token=${tokennumber}`
    },
   })

   //check status code
   await expect(deletepairesponse.status()).toBe(404);

   //its simple plain text.
   //how to validate text.
   await expect(deletepairesponse.statusText()).toBe("Not Found")
});

