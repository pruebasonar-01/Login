Feature: User Authentication tests

  Background:
    Given User navigates to the application
    And User click on the login link

  Scenario: Login should be success with 2FA
    And User enter the username as "jhoansusa"
    And User enter the password as "Ab891215*"
    And User enter the 2FA code as 2FACode
    When User click on the login button
    Then Login should be success

  Scenario: Login should not be success
    Given User enter the username as "jhoansusa"
    Given User enter the password as ""
    When User click on the login button
    But Login should fail