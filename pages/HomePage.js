const { expect } = require('@playwright/test');

class HomePage {
    constructor(page) {
        this.page = page;
    }

    async navigate() {
        await this.page.goto('/');
    }

    /** Assert that the Contact form is visible */
    async assertContactFormVisible() {
        await expect(
            this.page.getByRole('heading', { name: 'Send Us a Message' })
        ).toBeVisible();

        await expect(
            this.page.getByRole('button', { name: 'Submit' })
        ).toBeVisible();
    }

    /**"Verify that the 'Book this room' buttons are present" */
    async assertBookThisRoomButtonsPresent() {
        const bookThisRoom = this.page.getByRole('link', {
            name: /book this room/i,
        });

        // Soft assertion: logs failure but kept here to continue on further tests (Book this form button is not present on UI so continuing the actual UI behaviour test)
        await expect.soft(bookThisRoom.first()).toBeVisible();
    }

    /** Actual UI behaviour:Verify booking buttons for room types ("Book now") */
    async assertRoomBookingButtonsPresent() {
        // Anchor to the Rooms section
        const roomsSection = this.page.locator('#rooms');

        // Ensure Rooms section is visible first
        await expect(roomsSection).toBeVisible();

        // Find "Book now" links within Rooms section only
        const bookNowLinks = roomsSection.getByRole('link', {
            name: /book now/i,
        });

        // Assert that at least one booking action is visible
        await expect(bookNowLinks.first()).toBeVisible();
    }

    async getFirstRoomName() {
        return await this.page
            .getByRole('heading', { level: 3 })
            .first()
            .innerText();
    }
}

module.exports = { HomePage };