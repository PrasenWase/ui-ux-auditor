const {chromium}=require("playwright")  // import playwright browser 

async function test(){
    const browser=await chromium.launch({
        headless:false,
    })
    const page=await browser.newPage()
    await page.goto("https://google.com")
    console.log(await page.title());
      await browser.close();
}
test();