//post request with faker library.
//faker for normal test data.
//luxon for dates.

const{test, expect} = require('@playwright/test')
//use request fixture to work with apis

import {faker} from "@faker-js/faker"

//datetime is class so write in caps.
//else you wont get auto suggestions.

const {DateTime} =require("luxon")

test('post with faker and luxon', async({request}) => {

    //first create fake test data
    const firstname=faker.person.firstName()
    const lastname=faker.person.lastName()

    //generate random number between 1 to 1000
    const totalprice=faker.number.int(1000)

    //use luxon to get the current date time and then format as per our needs.
    const checkindate=DateTime.now().toFormat("yyyy-MM-dd")

    //add five days to current date for checkout
    const checkoutdate=DateTime.now().plus({day:5}).toFormat("yyyy-MM-dd")

    //now create the request with above data.

    const postapiresponse=await request.post("/booking",{

        //data for body
        data:{

            firstname: firstname,
            lastname: lastname,
            totalprice: totalprice,
            depositpaid: true,
            bookingdates:{
                checkin: checkindate,
                checkout: checkoutdate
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
    expect(respinjson.booking).toHaveProperty("firstname", firstname )
    expect(respinjson.booking).toHaveProperty("lastname", lastname )

    //validate the response in nested json
    expect(respinjson.booking.bookingdates).toHaveProperty("checkin", checkindate )
    expect(respinjson.booking.bookingdates).toHaveProperty("checkout", checkoutdate )
    
});

