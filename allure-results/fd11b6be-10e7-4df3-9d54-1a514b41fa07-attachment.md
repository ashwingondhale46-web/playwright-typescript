# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: playwrightpractice.spec.ts >> 5. Verify elements using data-testid
- Location: tests\playwrightpractice.spec.ts:34:10

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('app')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByTestId('app') with timeout 5000ms
  - waiting for getByTestId('app')

```

```yaml
- banner:
  - heading "🧪 Playwright · filter lab" [level=1]
  - paragraph:
    - text: practice
    - code: .filter()
    - text: ","
    - code: .and()
    - text: ","
    - code: getByTestId
    - text: "& chaining"
- text: 📦 Filter by text hasText
- list:
  - listitem:
    - heading "Product 1" [level=3]
    - button "Add to cart"
  - listitem:
    - heading "Product 2" [level=3]
    - button "Add to cart"
- code: "page.getByRole('listitem').filter({ hasText: 'Product 2' }).getByRole('button').click()"
- text: 🚫 Filter · hasNotText not
- list:
  - listitem: 📱 Smartphone In stock
  - listitem: 🎧 Headphones Out of stock
  - listitem: ⌚ Smartwatch In stock
  - listitem: 💻 Laptop In stock
  - listitem: 📷 Camera Out of stock
- code: "filter({ hasNotText: 'Out of stock' }) → count 3"
- text: 🍎 getByTestId data-testid
- list:
  - listitem: 🍏 apple
  - listitem: 🍌 banana
  - listitem: 🍊 orange
  - listitem: 🥝 kiwi
  - listitem: 🥭 mango
- code: page.getByTestId('banana')
- text: •
- code: getByTestId('orange')
- text: ⛓️ Chaining filters nested
- list:
  - listitem:
    - text: 👤 John
    - button "Say hello"
  - listitem:
    - text: 👤 Mary
    - button "Say hello"
  - listitem:
    - text: 👤 John
    - button "Say goodbye"
  - listitem:
    - text: 👤 Mary
    - button "Say goodbye"
- code: "getByRole('listitem').filter({ hasText: 'John' }).getByRole('button', { name: 'Say goodbye' })"
- text: 🔗 .and() simultaneous
- button "📬 Subscribe"
- button "📭 Unsubscribe"
- button "⭐ Subscribe (alt)"
- button "🔗 Share"
- code: page.getByRole('button').and(page.getByTitle('Subscribe'))
- text: → first & third button 🧩 extra · filter combo practice
- list:
  - listitem:
    - text: 📘 Task A done
    - button "details"
  - listitem:
    - text: 📙 Task B pending
    - button "details"
  - listitem:
    - text: 📗 Task C done
    - button "details"
  - listitem:
    - text: 📕 Task D waiting
    - button "details"
- text: "filter({ hasText: 'done' }) getByRole('button', { name: 'details' }) 🧪"
- code: getByTestId('apple')
- text: 🔎
- code: "filter({ hasNotText: 'Out of stock' })"
- text: ⛓️
- code: .filter().getByRole()
- text: 🔗
- code: .and()
- text: + extra list items ⚡ All interactive elements are static — use them as practice targets for Playwright locators.
- code: getByRole
- text: ·
- code: filter
- text: ·
- code: hasText
- text: ·
- code: hasNotText
- text: ·
- code: getByTestId
- text: ·
- code: .and()
```

# Test source

```ts
  1   | import{test,expect}from '@playwright/test';
  2   | 
  3   | test('1. add to cart button visible',async({page})=>{
  4   |     await page.goto('https://sdetqa.vercel.app/filters_practice');
  5   |     const product=page.getByRole('heading',({name:'Product 2'}));
  6   |     await expect(product).toBeVisible();
  7   |     await page.waitForTimeout(2000);
  8   |     const addtocart=page.getByRole('listitem').filter({hasText:'Product 2'})
  9   |     await expect(addtocart).toBeVisible();
  10  | 
  11  | })
  12  |    test.skip('2. Count items not having "Out of stock',async({page})=>{
  13  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  14  |       await page.waitForTimeout(2000);
  15  |       const instock=page.locator('.card').nth(1).getByRole('listitem').filter({hasText:'In stock'});
  16  |       await expect(instock).toHaveCount(3);
  17  |    })
  18  | 
  19  |    test.skip('3. Find items with "In stock"',async({page})=>{
  20  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  21  |       await page.waitForTimeout(2000);
  22  |       const instock=page.locator('.card').nth(1).getByRole('listitem').filter({hasText:'In stock'});
  23  |       await expect(instock).toHaveCount(3);
  24  | 
  25  |    })
  26  | 
  27  |     test('4. Find items with "Out of stock"',async({page})=>{
  28  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  29  |       await page.waitForTimeout(2000);
  30  |       const instock=page.locator('.card').nth(1).getByRole('listitem').filter({hasText:'Out of stock'});
  31  |       await expect(instock).toHaveCount(2);
  32  |     })
  33  | 
  34  |      test('5. Verify elements using data-testid',async({page})=>{
  35  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  36  |       await page.waitForTimeout(2000);
  37  |       const applefruit=page.getByTestId('app');
> 38  |       await expect(applefruit).toBeVisible();
      |                                ^ Error: expect(locator).toBeVisible() failed
  39  |       const bananafruit=page.getByTestId('banana');
  40  |       await expect(bananafruit).toBeVisible();
  41  |       const orangefruit=page.getByTestId('orange');
  42  |       await expect(orangefruit).toBeVisible();
  43  |     })
  44  | 
  45  |      test('6. Count all elements with test ids',async({page})=>{
  46  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  47  |       await page.waitForTimeout(2000);
  48  |       const allelements=page.locator('[data-testid]');
  49  |       await expect(allelements).toHaveCount(5);
  50  | 
  51  |      })
  52  | 
  53  |       test('7.Find "Say goodbye" button for John',async({page})=>{
  54  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  55  |       await page.waitForTimeout(2000);
  56  |       const jhon=page.getByText('👤 John').first();
  57  |       await expect(jhon).toBeVisible();
  58  |       const goodbye=page.getByRole('listitem').filter({hasText:'👤 John'}).getByRole('button',({name:'Say goodbye'}));
  59  |       await expect(goodbye).toBeVisible();
  60  |       })
  61  | 
  62  |     test('8.Find "Say hello" button for Mary',async({page})=>{
  63  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  64  |       await page.waitForTimeout(2000);
  65  |       const mary=page.getByText('👤 Mary').first();
  66  |       await expect(mary).toBeVisible();
  67  |       const hello=page.getByRole('listitem').filter({hasText:'👤 Mary'}).getByRole('button',({name:'Say hello'}));
  68  |       await expect(hello).toBeVisible();
  69  |       })
  70  | 
  71  |        test('9.Count "Say hello" buttons for John',async({page})=>{
  72  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  73  |       await page.waitForTimeout(2000);
  74  |       const hellojohn=page.getByRole('listitem').filter({hasText:'👤 John'}).getByRole('button',({name:'Say hello'}));
  75  |       await expect(hellojohn).toHaveCount(1);
  76  |        })
  77  | 
  78  |      test('10.Count "Say goodbye" buttons for Mary',async({page})=>{
  79  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  80  |       await page.waitForTimeout(2000);
  81  |       const goodbyemary=page.getByRole('listitem').filter({hasText:'👤 Mary'}).getByRole('button',({name:'Say goodbye'}));
  82  |       await expect(goodbyemary).toHaveCount(1);
  83  |        })
  84  | 
  85  |     test('11.Count all buttons for John',async({page})=>{
  86  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  87  |       await page.waitForTimeout(2000);
  88  |       const allbutton=page.getByRole('listitem').filter({hasText:'👤 John'}).getByRole('button');
  89  |       await expect(allbutton).toHaveCount(2);
  90  |        })
  91  | 
  92  |         test('12.Find "Subscribe" buttons using multiple conditions',async({page})=>{
  93  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  94  |       const subscribe=page.getByRole('button').and(page.getByTitle('Subscribe')).first();
  95  |       await expect(subscribe).toBeVisible();
  96  |         });
  97  | 
  98  |      test('13.Find "Unsubscribe" button',async({page})=>{
  99  |       await page.goto('https://sdetqa.vercel.app/filters_practice');
  100 |       const unsubscribe=page.getByRole('button').and(page.getByTitle('Unsubscribe'));
  101 |       await expect(unsubscribe).toBeVisible();
  102 |         });
  103 | 
  104 | 
  105 | 
  106 | 
  107 | 
  108 |        
  109 | 
  110 | 
  111 | 
  112 |    
  113 | 
  114 | 
  115 | 
```