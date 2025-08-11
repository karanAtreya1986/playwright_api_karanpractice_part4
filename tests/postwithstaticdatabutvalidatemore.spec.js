//post request with static request body

const{test, expect} = require('@playwright/test')
//use request fixture to work with apis

test('post with static request body', async({request}) => {

    const postapiresponse=await request.post("/booking",{

        //data for body
        data:{

            firstname: "hello",
            lastname: "world",
            totalprice: 1000,
            depositpaid: true,
            bookingdates:{
                checkin: "2018-01-01",
                checkout: "2019-01-01"
            },
            additionalneeds: "super bowls",
        },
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

