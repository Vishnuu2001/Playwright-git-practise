import { test, expect } from '@playwright/test';
import { request } from 'playwright';

test("Test Post request",async()=>{
    let requestcontext=await request.newContext()
    let response = await requestcontext.post("http://localhost:8080/api/users/",
        {
            data:{
                      email: "Trump@way2automation.com",
                      firstName: "Donald",
                      lastName: "Trump"  
                 }
        }
    )
    expect(response.status()).toBe(201)
})