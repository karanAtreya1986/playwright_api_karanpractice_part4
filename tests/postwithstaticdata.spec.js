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
    
});

