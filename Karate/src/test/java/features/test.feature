Feature: Hello World
Scenario: Verify a simple GET request
    Given url 'https://automationintesting.online/'
    When method get
    Then status 200