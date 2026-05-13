# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: adminpage.spec.js >> Admin authentication and dashboard verification
- Location: tests\adminpage.spec.js:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /inbox/i })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: /inbox/i })
    - waiting for" https://automationintesting.online/admin/rooms" navigation to finish...
    - navigated to "https://automationintesting.online/admin/rooms"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e4]:
      - generic [ref=e5]:
        - link "Restful Booker Platform Demo" [ref=e6] [cursor=pointer]:
          - /url: /
        - generic [ref=e7]:
          - list [ref=e8]:
            - listitem [ref=e9]:
              - link "Rooms" [ref=e10] [cursor=pointer]:
                - /url: /admin/rooms
            - listitem [ref=e11]:
              - link "Report" [ref=e12] [cursor=pointer]:
                - /url: /admin/report
            - listitem [ref=e13]:
              - link "Branding" [ref=e14] [cursor=pointer]:
                - /url: /admin/branding
            - listitem [ref=e15]:
              - link "Messages 4" [ref=e16] [cursor=pointer]:
                - /url: /admin/message
                - text: Messages
                - generic [ref=e17]: "4"
          - list [ref=e18]:
            - listitem [ref=e19]:
              - link "Front Page" [ref=e20] [cursor=pointer]:
                - /url: /
            - listitem [ref=e21]:
              - button "Logout" [ref=e22] [cursor=pointer]
    - generic [ref=e24]:
      - generic [ref=e25]:
        - paragraph [ref=e27]: "Room #"
        - paragraph [ref=e29]: Type
        - paragraph [ref=e31]: Accessible
        - paragraph [ref=e33]: Price
        - paragraph [ref=e35]: Room details
      - generic [ref=e38]:
        - paragraph [ref=e40]: "101"
        - paragraph [ref=e42]: Single
        - paragraph [ref=e44]: "true"
        - paragraph [ref=e46]: "100"
        - paragraph [ref=e48]: TV, WiFi, Safe
        - generic [ref=e50]: 
      - generic [ref=e52]:
        - paragraph [ref=e54]: "102"
        - paragraph [ref=e56]: Double
        - paragraph [ref=e58]: "true"
        - paragraph [ref=e60]: "150"
        - paragraph [ref=e62]: TV, Radio, Safe
        - generic [ref=e64]: 
      - generic [ref=e66]:
        - paragraph [ref=e68]: "103"
        - paragraph [ref=e70]: Suite
        - paragraph [ref=e72]: "true"
        - paragraph [ref=e74]: "225"
        - paragraph [ref=e76]: Radio, WiFi, Safe
        - generic [ref=e78]: 
      - generic [ref=e80]:
        - textbox [ref=e82]
        - combobox [ref=e84]:
          - option "Single" [selected]
          - option "Twin"
          - option "Double"
          - option "Family"
          - option "Suite"
        - combobox [ref=e86]:
          - option "false" [selected]
          - option "true"
        - textbox [ref=e88]
        - generic [ref=e89]:
          - generic [ref=e90]:
            - generic [ref=e92]:
              - checkbox "WiFi" [ref=e93]
              - generic [ref=e94]: WiFi
            - generic [ref=e96]:
              - checkbox "TV" [ref=e97]
              - generic [ref=e98]: TV
            - generic [ref=e100]:
              - checkbox "Radio" [ref=e101]
              - generic [ref=e102]: Radio
          - generic [ref=e103]:
            - generic [ref=e105]:
              - checkbox "Refreshments" [ref=e106]
              - generic [ref=e107]: Refreshments
            - generic [ref=e109]:
              - checkbox "Safe" [ref=e110]
              - generic [ref=e111]: Safe
            - generic [ref=e113]:
              - checkbox "Views" [ref=e114]
              - generic [ref=e115]: Views
        - button "Create" [ref=e117] [cursor=pointer]
  - alert [ref=e118]
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class AdminDashboardPage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  |   }
  7  | 
  8  |   async assertRedirectedToDashboard() {
  9  |     await expect(
  10 |       this.page.getByRole('heading', { name: /inbox/i })
> 11 |     ).toBeVisible();
     |       ^ Error: expect(locator).toBeVisible() failed
  12 |   }
  13 | 
  14 |   async assertLogoutButtonVisible() {
  15 |     await expect(
  16 |       this.page.getByRole('button', { name: /logout/i })
  17 |     ).toBeVisible();
  18 |   }
  19 | 
  20 |   async navigateToRooms() {
  21 |     await this.page.getByRole('link', { name: /rooms/i }).click();
  22 |   }
  23 | 
  24 |   async getFirstRoomName() {
  25 |     return await this.page
  26 |       .getByRole('heading', { level: 3 })
  27 |       .first()
  28 |       .innerText();
  29 |   }
  30 | }
  31 | 
  32 | module.exports = { AdminDashboardPage };
```