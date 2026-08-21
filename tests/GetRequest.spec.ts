import { test, expect, request } from '@playwright/test';

test("Test a GET Request", async () => {

    const requestContext = await request.newContext({
        baseURL: "http://127.0.0.1:8080"
    });

    // Get all users
    const response = await requestContext.get("/api/users");

    // Validate Status Code
    expect(response.status()).toBe(200);

    // Print Response Body
    const responseBody = await response.text();
    console.log("Response Body:");
    console.log(responseBody);

    // Convert Response to JSON
    const responseJson = await response.json();

    // Validate response is an array
    expect(Array.isArray(responseJson)).toBeTruthy();

    // Validate number of users
    expect(responseJson.length).toBeGreaterThan(0);

    // Validate first user
    expect(responseJson[0].id).toBe(1);
    expect(responseJson[0].email).toBe("trainer@way2automation.com");
    expect(responseJson[0].firstName).toBe("Rahul");
    expect(responseJson[0].lastName).toBe("Arora");

    // Print first user details
    console.log("ID         :", responseJson[0].id);
    console.log("Email      :", responseJson[0].email);
    console.log("First Name :", responseJson[0].firstName);
    console.log("Last Name  :", responseJson[0].lastName);

    // Print all response headers
    console.log("Response Headers:");
    console.log(response.headers());

    // Close request context
    await requestContext.dispose();

});