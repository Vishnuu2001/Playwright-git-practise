import { test, expect,request } from '@playwright/test';

test.describe("Checking all CRUD operations",()=>{
  const baseUrl = 'https://restful-booker.herokuapp.com';
  let authToken: string;
  let bookingId: number;
    // 1. Authenticate and create a resource before tests
    test.beforeAll("Create a user before testing",async({request})=>{

        const authresponse = await request.post(`${baseUrl}/auth`,{
            data:{
                    username: "admin",
                    password: "admin"

                },

        });
        authToken = ( await authresponse.json()).token;

        const createResponse = await request.post(`${baseUrl}/booking`, {
            data: {
                firstname: 'John', lastname: 'Doe', totalprice: 150, depositpaid: true,
                bookingdates: { 
                    checkin: '2026-07-01', 
                    checkout: '2026-07-10' 
                },
                additionalneeds: 'Breakfast',
            },
    });
    bookingId = (await createResponse.json()).bookingid;

    })
      // 2. PUT Request: Complete replacement
    test("Checking PUT",async({request})=>{
        await request.put(`${baseUrl}/booking/${bookingId}`,
            {
                headers:
                {
                    'Cookie': `token=${authToken}`
                },
                data:
                {
                    firstname: 'Jane', lastname: 'Smith', totalprice: 200,
                    depositpaid: false,
                    bookingdates: { checkin: '2026-07-01', checkout: '2026-07-10' },
                    additionalneeds: 'Late Checkout'
    

                }

            })

    })

    // 3. PATCH Request: Partial update
    test("PATH testcase",async({request})=>{
        let patchrsponse=await request.patch(`${baseUrl}/booking/${bookingId}`,{
             headers:{
                'Cookie': `token=${authToken}`
             },
             data: { firstname: 'Alice', totalprice: 350 }   
        })
    })
})
