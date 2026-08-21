import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';


//test data
const email="Appu@gmail.com";
const pass="Appu@123";
const EventName=`Event ${Date.now()}`;
let price="250";
let baseUrl="https://eventhub.rahulshettyacademy.com"

//Login function
    async function EventLogin(page) {
    await page.goto(baseUrl);
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByLabel("Password").fill(pass);
    
    await page.locator('#login-btn').click();
    await expect(page.getByText("Browse Events →")).toBeVisible();   
    
}

///Test excution
    test('Check the event booking',async({page})=>{
    await EventLogin(page);
    await page.goto(`${baseUrl}/admin/events`)
    //await page.locator("div[class='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'] a[href='/admin/events']").click();
    await page.locator('#event-title-input').fill(EventName);
    await page.locator("#admin-event-form textarea").fill("B'day party");
    await page.getByLabel("City").fill("Bangalore");
    await page.getByLabel("Venue").fill("Drunken daddy");
    await page.getByLabel("Event Date & Time").fill("2027-12-12T11:11");
    await page.getByLabel("Price ($)").fill(price);
    await page.getByLabel("Total Seats").fill("50");
    await page.locator('#add-event-btn').click();
    await expect(page.getByText('Event created!')).toBeVisible();


    //find my event

    await page.goto(`${baseUrl}/events`); //await page.goto(baseUrl+'/events')
    await expect(page.getByTestId("event-card").first()).toBeVisible();
    const ourCard=await page.getByTestId("event-card").filter({hasText:EventName})
    await expect(ourCard).toBeVisible({timeout:5000})
    

const seatsBeforeBooking = parseInt(await ourCard.getByText('seat').first().innerText());
  console.log(`Seats before booking: ${seatsBeforeBooking}`);
 
    // ── Step 4: Fill the booking form ────────────────────────────────────────

  // Quantity defaults to 1 — verify via id
  const ticketCount = page.locator('#ticket-count');
  await expect(ticketCount).toHaveText('1');

  // Located by label
  await page.getByLabel('Full Name').fill('Test Student');

  // Located by id
  await page.locator('#customer-email').fill('test.student@example.com');

  // Located by placeholder
  await page.getByPlaceholder('+91 98765 43210').fill('9876543210');

  // Located by CSS class
  await page.locator('.confirm-booking-btn').click();

  // ── Step 5: Verify booking confirmation ──────────────────────────────────

  // Located by CSS class
  const bookingRefEl = page.locator('.booking-ref').first();
  await expect(bookingRefEl).toBeVisible();

  const bookingRef = (await bookingRefEl.innerText()).trim();
  expect(bookingRef.charAt(0)).toBe(eventTitle.trim().charAt(0).toUpperCase());

  console.log(`Booking confirmed. Ref: ${bookingRef}`);

  // ── Step 6: Verify booking appears in My Bookings ────────────────────────
  await page.getByRole('link', { name: 'View My Bookings' }).click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);

  // Located by id
  const bookingCards = page.locator('#booking-card');
  await expect(bookingCards.first()).toBeVisible();

  // Find the card that contains our booking ref (via CSS class inside the card)
  const matchingCard = bookingCards.filter({ has: page.locator('.booking-ref', { hasText: bookingRef }) });
  await expect(matchingCard).toBeVisible();

  // Verify event title also appears in the same card
  await expect(matchingCard).toContainText(eventTitle);

  console.log(`Booking card found in My Bookings for ref: ${bookingRef}`);

  // ── Step 7: Verify seat count reduced on Events page ─────────────────────
  await page.goto(`${BASE_URL}/events`);
  await expect(eventCards.first()).toBeVisible();

  // Find the same event by title
  const updatedCard       = eventCards.filter({ hasText: eventTitle }).first();
  await expect(updatedCard).toBeVisible();

  const seatsAfterBooking = parseInt(await updatedCard.getByText('seat').first().innerText());
  console.log(`Seats after booking: ${seatsAfterBooking}`);

  // Booked 1 ticket — count must drop by exactly 1
  expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
});

    
 
