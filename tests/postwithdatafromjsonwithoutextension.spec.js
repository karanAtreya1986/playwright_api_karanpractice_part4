//post request from test data

const{test, expect} = require('@playwright/test')
//use request fixture to work with apis

//dont add extension and check if it works.
//works without extension also.
const postrequest=require("../testdata/postdata")

test('post with body from test data', async({request}) => {

    const postapiresponse=await request.post("/booking",{

        //data for body
        data:postrequest,
    })

    //get the response in json format
    const respinjson=await postapiresponse.json()
    console.log(respinjson)

    //validate status code and message
    //status message like created ok etc.
    expect(postapiresponse.ok()).toBeTruthy()
    expect(postapiresponse.status()).toBe(200)

    //validate the response fields
    expect(respinjson.booking).toHaveProperty("firstname", "hello" )
    expect(respinjson.booking).toHaveProperty("lastname", "world" )

    //validate the response in nested json
    expect(respinjson.booking.bookingdates).toHaveProperty("checkin", "2018-01-01" )
    expect(respinjson.booking.bookingdates).toHaveProperty("checkout", "2019-01-01" )
    
});

