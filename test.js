import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  await page.goto('http://localhost:5173');
  
  // Add a student
  await page.type('input[name="name"]', 'John');
  await page.type('input[name="email"]', 'john@example.com');
  await page.type('input[name="age"]', '25');
  await page.click('button[type="submit"]');
  
  console.log("Added student John");
  
  // Wait for table to update
  await page.waitForSelector('table tbody tr');
  const studentHTML = await page.$eval('table tbody tr', el => el.innerHTML);
  console.log("First row content:", studentHTML);
  
  // Click edit
  await page.evaluate(() => {
    const buttons = document.querySelectorAll('button');
    const editBtn = Array.from(buttons).find(b => b.textContent === 'Edit');
    editBtn.click();
  });
  
  console.log("Clicked Edit");
  
  // Wait for form to populate
  await new Promise(r => setTimeout(r, 500));
  
  const nameVal = await page.$eval('input[name="name"]', el => el.value);
  console.log("Form name value populated:", nameVal);
  
  // Clear name input and type ' Doe'
  await page.click('input[name="name"]', { clickCount: 3 });
  await page.keyboard.press('Backspace');
  await page.type('input[name="name"]', 'John Doe');
  
  const nameValUpdated = await page.$eval('input[name="name"]', el => el.value);
  console.log("Form name value changed to:", nameValUpdated);
  
  // Submit update
  await page.evaluate(() => {
    const submitBtn = document.querySelector('button[type="submit"]');
    submitBtn.click();
  });
  
  // Check if it updated
  await new Promise(r => setTimeout(r, 500));
  
  const updatedHTML = await page.$eval('table tbody tr', el => el.innerHTML);
  console.log("Updated row content:", updatedHTML);
  
  await browser.close();
})();
